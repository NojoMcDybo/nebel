// Baut www/: die Simulation (index.html) und den Pulsgurt-Test (puls.html).
//
// Die Oberflaeche ist app/template.html der Website, beim Bauen gepatcht (app-patches.mjs).
import { build, transformSync } from "esbuild";
import { minifyInline } from "../../engine/scripts/minify-inline.mjs";
import { applyPatches } from "./app-patches.mjs";
import { toEnglish } from "./app-en.mjs";
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import vm from "node:vm";
import { loadParts, site } from "./core.mjs";

let parts;
try { parts = await loadParts(); } catch (e) { console.error(e.message); process.exit(1); }
const { engine, adapter, personas, beltEngine, data, ctx, core } = parts;

rmSync("www", { recursive: true, force: true });
mkdirSync("www", { recursive: true });

/* Antwortprofile der Personen einmal hier rechnen, wie build-viewer.mjs: im Handy waeren es Sekunden. */
const profiles = {};
for (const p of core.PERSONAS) {
  const s = ctx.window.SUBJECTS.find((x) => x.id === p.id);
  if (!s) throw new Error(`Person ${p.name}: Subjekt ${p.id} fehlt`);
  profiles[p.id] = ctx.Nebel.responseProfile(ctx.Nebel.nebelParameters(s.subject), s.therapy);
}
const profilesJs = `window.PROFILES = ${JSON.stringify(profiles)};`;

let patched;
try { patched = applyPatches(readFileSync("../app/template.html", "utf8")); } catch (e) { console.error(e.message); process.exit(1); }
const html = patched
  .replace("/*__ENGINE__*/", () => engine)
  .replace("/*__ADAPTER__*/", () => adapter + "\n" + beltEngine)
  .replace("/*__PERSONAS__*/", () => personas + "\n" + profilesJs);
if (/\/\*__[A-Z]+__\*\//.test(html)) throw new Error("index.html: Platzhalter nicht ersetzt");
/* Sprachknoepfe: Datei statt Ordner, siehe LANG_DE in app-patches.mjs */
const fileHref = (h, from, to) => {
  if (h.split(from).length !== 2) throw new Error(`Sprachknopf ${from} nicht genau einmal`);
  return h.replace(from, to);
};
const small = minifyInline(fileHref(html, 'data-href="en/"', 'data-href="en/index.html"'), transformSync);   // wie die Website, nach der Platzhalterpruefung (Kommentare fallen weg)
for (const m of small.matchAll(/<script>([\s\S]*?)<\/script>/g)) new vm.Script(m[1], { filename: "index.html" });
writeFileSync("www/index.html", small);
/* en/index.html: dieselbe Seite auf Englisch (app-en.mjs). Welche Sprache startet, entscheidet index.html selbst. */
const en = toEnglish(html);
if (en.missing.length) console.warn(`en: ${en.missing.length} Website-Paare ohne Treffer, bleiben deutsch:\n  ` + en.missing.map((x) => x.slice(0, 80)).join("\n  "));
const smallEn = minifyInline(fileHref(en.html, 'data-href="../"', 'data-href="../index.html"'), transformSync);
for (const m of smallEn.matchAll(/<script>([\s\S]*?)<\/script>/g)) new vm.Script(m[1], { filename: "en/index.html" });
mkdirSync("www/en", { recursive: true });
writeFileSync("www/en/index.html", smallEn);

writeFileSync("www/personen-daten.js", data);
cpSync(resolve(site, "fonts"), "www/fonts", { recursive: true });
cpSync(resolve(site, "lizenzen"), "www/lizenzen", { recursive: true });
/* Rechtsseite der Website, ergaenzt um die Bibliotheken, die nur in der App stecken (MIT
   verlangt den Lizenztext bei Weitergabe; Cordova-Teile von Capacitor: Apache-2.0, liegt schon bei). */
const LIBS = [
  ["Capacitor (Core und iOS)", "@capacitor/ios", "Drifty Co."],
  ["Capacitor Local Notifications", "@capacitor/local-notifications", "Ionic"],
  ["Capacitor Bluetooth LE", "@capacitor-community/bluetooth-le", "Capacitor plugin for Bluetooth Low Energy"],
];
for (const [, pkg] of LIBS) cpSync(resolve("node_modules", pkg, "LICENSE"), `www/lizenzen/MIT-${pkg.split("/").pop()}.txt`);
const libsHtml = `<h3>Bibliotheken der iPhone-App</h3>
    <p>${LIBS.map(([name, pkg, who]) => `${name} (© ${who}), MIT: <a href="lizenzen/MIT-${pkg.split("/").pop()}.txt">Lizenz</a>`).join("; ")}. Darin enthaltene Teile von Apache Cordova stehen unter der <a href="lizenzen/Apache-2.0.txt">Apache License 2.0</a>.</p>

    <h3>Schriften</h3>`;
const legal = readFileSync(resolve(site, "rechtliches.html"), "utf8");
if (legal.split("<h3>Schriften</h3>").length !== 2) throw new Error("rechtliches.html: Anker <h3>Schriften</h3> nicht genau einmal, Bibliotheken nicht eingetragen");
// Im CI darf keine App ohne Impressum entstehen (AUDIT.md K1); lokal reicht der Platzhalter.
if (process.env.CI && legal.includes("fehlt: NEBEL_IMPRESSUM")) throw new Error("rechtliches.html: Impressum fehlt, NEBEL_IMPRESSUM_* nicht gesetzt");
/* Datenschutz fuer die App statt fuer die Website (AUDIT.md M1): kein GitHub Pages, kein
   Browser, Bezug ueber Apple, App-eigene Speicher. Jeder Anker genau einmal, sonst Abbruch. */
const APP_LEGAL = [
  ["<h3>Schriften</h3>", libsHtml],
  ["Impressum, Datenschutz und woher die Teile dieser Seite stammen.", "Impressum, Datenschutz und woher die Teile dieser App stammen."],
  ["Die Seite ist nicht bestimmt", "Die App ist nicht bestimmt"],
  ["Kurz: Diese Seite setzt keine Cookies, enthält kein Tracking und lädt nichts von Dritten nach, auch keine Schriften. Was du in der Simulation tust, bleibt in deinem Browser.",
   "Kurz: Die App hat kein Konto, keine Werbung, kein Tracking und lädt nichts aus dem Internet nach. Was du in der Simulation tust, bleibt auf deinem iPhone."],
  [/<h3>Bereitstellung über GitHub Pages<\/h3>\s*<p>[\s\S]*?<\/p>/, `<h3>Bezug über den App Store</h3>
    <p>Die App bekommst du über Apples App Store (in der EU: Apple Distribution International Ltd., Hollyhill Industrial Estate, Hollyhill, Cork, Irland). Für Download, Updates und dein Apple-Konto ist Apple selbst verantwortlich, nach der <a href="https://www.apple.com/de/legal/privacy/">Datenschutzrichtlinie von Apple</a>. Ich erhalte von Apple nur zusammengefasste Zahlen ohne Bezug zu dir, etwa wie oft die App geladen wurde, und Absturzberichte nur, wenn du in den iPhone-Einstellungen das Teilen mit App-Entwicklern erlaubt hast.</p>
    <p>Links zur Website oder zu GitHub öffnen deinen Browser. Dort gelten die Angaben des jeweiligen Anbieters; die Website läuft über GitHub Pages (GitHub B.V., Amsterdam), Einzelheiten in der Datenschutzerklärung der Website.</p>`],
  ["<h3>Speicherung in deinem Browser</h3>", "<h3>Speicherung auf deinem iPhone</h3>"],
  ["Die Seite legt im lokalen Speicher deines Browsers (localStorage) einige Einträge ab", "Die App legt in ihrem eigenen Speicher auf dem iPhone einige Einträge ab"],
  ["Die englische Fassung nutzt eigene Einträge mit <code>nebel.en.</code> vorne. ", ""],
  ["alles zusammen löschst du über die Website-Daten deines Browsers. Die Exporte als CSV und JSON entstehen ebenfalls nur auf deinem Gerät.",
   "alles zusammen löschst du, indem du die App vom iPhone entfernst."],
  [/(dann misst die App deinen Ruhepuls am Gurt\.<\/p>)/, `$1
    <p>Außerdem legt die App auf dem Gerät ab: die Kennung des zuletzt verbundenen Pulsgurts, damit er sich von selbst wieder verbindet (<code>nebel.hr.device</code>), auf der Seite „Pulsgurt prüfen“ die Zahl der Pulswerte je Minute der letzten Stunde (<code>nebel.hr.counts</code>), die gewählte Sprache (<code>nebel.lang</code>), ob du Alarme willst (<code>nebel.alarme.v1</code>) und, wenn das Gurtsignal abreißt, einen Zwischenstand mit deinen Eingaben, bis die Lücke aus Health gefüllt ist, höchstens drei Tage (<code>nebel.gap.v1</code>). Für Widget und Live-Aktivität liegt der aktuelle simulierte Wert mit Namen der Person und deinem Pulswert im gemeinsamen Speicher von App und Widget. Wecker und Mitteilungen plant iOS auf dem Gerät; sie enthalten nur simulierte Werte. Rechtsgrundlage ist auch hier § 25 Abs. 2 Nr. 2 TDDDG. Die Erlaubnis für Bluetooth, Health, Mitteilungen und Wecker kannst du jederzeit in den iPhone-Einstellungen zurücknehmen.</p>`],
  ["Die Seite fragt", "Die App fragt"],
  ["die Zugriffsdaten liegen bei GitHub.", "die Daten zum Laden der App liegen bei Apple."],
  ["das passiert erst beim Rechnen im Browser", "das passiert erst beim Rechnen auf dem Gerät"],
  [/Stand dieser Seite: [\d.]+/, "Stand der App-Fassung: 09.12.2026"],   // bei Textaenderungen in APP_LEGAL nachziehen
];
let appLegal = legal;
for (const [find, repl] of APP_LEGAL) {
  const n = typeof find === "string" ? appLegal.split(find).length - 1 : (appLegal.match(new RegExp(find, "g")) || []).length;
  if (n !== 1) throw new Error(`rechtliches.html: Anker ${String(find).slice(0, 50)} kommt ${n}-mal vor, App-Fassung nicht gebaut`);
  appLegal = appLegal.replace(find, typeof find === "string" ? () => repl : repl);
}
writeFileSync("www/rechtliches.html", appLegal);   // Datenschutz auch in der App erreichbar

/* belt.js: der Bluetooth-Teil als Skript fuer index.html (window.NebelBelt) und fuer puls.html. */
await build({
  entryPoints: ["src/belt.ts"], bundle: true, format: "iife", globalName: "NebelBelt", target: "es2022",
  minify: true, outfile: "www/belt.js", logLevel: "error",
});
/* alarms.js: lokale Mitteilungen fuer die vorausberechneten Alarme (window.NebelAlarms). */
await build({
  entryPoints: ["src/alarms.ts"], bundle: true, format: "iife", globalName: "NebelAlarms", target: "es2022",
  minify: true, outfile: "www/alarms.js", logLevel: "error",
});
await build({
  entryPoints: ["src/main.ts"], bundle: true, format: "iife", target: "es2022", minify: true,
  outfile: "www/puls.js", logLevel: "error",
});
cpSync("src/puls.html", "www/puls.html");

/* alarm.wav: Weckton fuer die Mitteilungen. Ohne angegebenen Ton stellt iOS sie
   lautlos zu. Drei Pieptoene, Pause, wiederholt; 28 s, iOS spielt hoechstens 30 s. */
{
  const rate = 11025, secs = 28, n = rate * secs, buf = Buffer.alloc(44 + n * 2);
  buf.write("RIFF", 0); buf.writeUInt32LE(36 + n * 2, 4); buf.write("WAVEfmt ", 8);
  buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(1, 22);
  buf.writeUInt32LE(rate, 24); buf.writeUInt32LE(rate * 2, 28); buf.writeUInt16LE(2, 32); buf.writeUInt16LE(16, 34);
  buf.write("data", 36); buf.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) {
    const t = i / rate, p = t % 1.4, k = Math.floor(p / 0.25);      // 3 Toene à 0,15 s, dann Pause
    const on = k < 3 && p - k * 0.25 < 0.15;
    const v = on ? Math.sin(2 * Math.PI * (k === 1 ? 1320 : 880) * t) * 0.8 : 0;
    buf.writeInt16LE(Math.round(v * 32767), 44 + i * 2);
  }
  writeFileSync("www/alarm.wav", buf);
}
console.log(`www/ gebaut: index.html ${(small.length / 1024).toFixed(0)} KB, ${core.PERSONAS.length} Personen`);
