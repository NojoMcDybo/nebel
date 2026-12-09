// Englische Fassung der App (www/en/index.html). Grundlage sind die Uebersetzungen der
// Website (engine/scripts/i18n-en.mjs), angewandt auf die fertig gepatchte deutsche Seite.
// Dazu kommen hier die Texte, die es nur in der App gibt (app-patches.mjs, belt-engine.js).
//
// PRE  laeuft vor den Website-Paaren: App-Texte, damit kein kurzes Website-Paar mitten
//      hinein trifft, und Rueckbau von App-Aenderungen an Website-Texten.
// POST laeuft danach: Pfade (die Seite liegt in en/) und App-Wortlaut in Website-Texten.
// Jeder PRE-/POST-Anker muss genau so oft vorkommen wie angegeben, sonst bricht der Bau ab.
// Fehlende Website-Paare melden nur: die prueft der Website-Bau selbst.
import { PAIRS } from "../../engine/scripts/i18n-en.mjs";
import { LANG_DE, LANG_EN } from "./app-patches.mjs";

const PRE = [
  [LANG_DE, LANG_EN],
  // Gespeichert auf dem iPhone: zurueck auf den Website-Satz, damit das Website-Paar greift (POST setzt iPhone)
  ["Gespeichert wird nur auf diesem iPhone.", "Gespeichert wird nur in diesem Browser."],
  ['<p class="hint">Dein Spielstand bleibt beim Wechsel erhalten. Ändern lässt sich die Sprache auch in den iPhone-Einstellungen unter nebel.</p>',
   '<p class="hint">Your progress carries over when you switch. You can also change the language in the iPhone settings under nebel.</p>'],
  ['<p class="legal"><a href="rechtliches.html">Impressum · Datenschutz · Lizenzen</a> · <a href="puls.html">Pulsgurt prüfen</a></p>',
   '<p class="legal"><a href="../rechtliches.html">Imprint · Privacy · Licenses (German)</a> · <a href="../puls.html">Check heart rate strap</a></p>', 2],
  ['<script src="belt.js"></script>\n<script src="alarms.js"></script>', '<script src="../belt.js"></script>\n<script src="../alarms.js"></script>'],

  // Nachtblatt
  ['<h3>Schlafen gehen</h3>\n  <p style="font-size:15.5px;line-height:1.5;margin:0 0 16px" id="nightTxt">', '<h3>Going to sleep</h3>\n  <p style="font-size:15.5px;line-height:1.5;margin:0 0 16px" id="nightTxt">'],
  ["Leg das Handy weg und sperr es. nebel. rechnet weiter, auch wenn die App zu ist. Hast du den Wecker erlaubt, klingelt es wie der iPhone-Wecker, auch im Lautlos-Modus. Sonst kommt eine Mitteilung, und Lautlos oder ein Fokus können sie stumm schalten.",
   "Put the phone down and lock it. nebel. keeps calculating, even when the app is closed. If you allowed the alarm, it rings like the iPhone alarm clock, even in silent mode. Otherwise you get a notification, and silent mode or a Focus can mute it."],
  ["Im Schlaf liegt man manchmal auf dem Sensor. Dann misst er falsch tief, und der Alarm kommt trotzdem. Auch das gehört dazu.",
   "In your sleep you sometimes lie on the sensor. Then it reads falsely low, and the alarm goes off anyway. That is part of it too."],
  ['id="nightOK">Gute Nacht<', 'id="nightOK">Good night<'],
  ['`Fällt der Wert von ${PERSON.name} unter ${bgv(TRAIN_LOW)} oder steigt über ${bgv(TRAIN_HIGH)} ${UL()}, klingelt dein iPhone. Auch um drei Uhr nachts. Die Alarme kannst du jederzeit abschalten.`',
   '`If ${PERSON.name}\'s value drops below ${bgv(TRAIN_LOW)} or rises above ${bgv(TRAIN_HIGH)} ${UL()}, your iPhone rings. Even at three in the morning. You can turn the alarms off at any time.`'],
  ['"Die Alarme sind aus. Du wirst heute Nacht nicht geweckt, und nebel. rechnet trotzdem weiter."',
   '"The alarms are off. You will not be woken tonight, and nebel. keeps calculating anyway."'],

  // Reality-Blatt, Knoepfe
  ["In der App kommt dazu: Ein Pulsgurt bewegt die Person so, wie du dich bewegst. Fällt ihr Wert unter 80 oder steigt über 280, meldet sich nebel. mit einer Mitteilung, auch nachts bei gesperrtem iPhone.",
   "In the app there is more: a heart rate strap makes the person move the way you move. If their value drops below 80 or rises above 280, nebel. sends you a notification, even at night with the iPhone locked."],
  ['id="btnAlarm" style="display:none">Alarme: an<', 'id="btnAlarm" style="display:none">Alarms: on<'],
  ['alarmsOn ? "Alarme: an" : "Alarme: aus"', 'alarmsOn ? "Alarms: on" : "Alarms: off"'],
  ['>Pulsgurt verbinden</button>', '>Connect heart rate strap</button>'],
  ['>Ruhepuls messen</button>', '>Measure resting HR</button>'],

  // Bewegungskarte mit Gurt
  ['$("mvName").textContent = "Puls vom Gurt";', '$("mvName").textContent = "Heart rate from strap";'],
  ['"Die Person bewegt sich so, wie du dich bewegst. Alltagsbewegung und Training aus dem Plan ruhen."',
   '"The person moves the way you move. Everyday movement and training from the plan are paused."'],
  ['`Quelle: Pulsgurt · ${beltBpmNow} bpm · ${restNow ? `Ruhepuls ${restNow.bpm} (${restNow.src})` : "Ruhepuls unbekannt"}`',
   '`Source: heart rate strap · ${beltBpmNow} bpm · ${restNow ? `resting HR ${restNow.bpm} (${REST_SRC_EN[restNow.src] || restNow.src})` : "resting HR unknown"}`'],
  ['"Quelle: simuliert · suche Pulsgurt …"', '"Source: simulated · looking for strap …"'],
  ['"Quelle: simuliert · " + (beltMsg || "Gurt getrennt, verbinde neu …")', '"Source: simulated · " + (BELT_MSG_EN[beltMsg] || beltMsg || "strap disconnected, reconnecting …")'],
  ['"Quelle: simuliert" + (beltMsg ? " · " + beltMsg : "")', '"Source: simulated" + (beltMsg ? " · " + (BELT_MSG_EN[beltMsg] || beltMsg) : "")'],
  ['"Der Gurt misst deine Bewegung"', '"The strap measures your movement"'],
  ['var beltState = "aus", beltMsg = "", beltBpmNow = 0;',
   'var beltState = "aus", beltMsg = "", beltBpmNow = 0;\nconst BELT_MSG_EN = { "Gurt nicht erreichbar": "strap not reachable", "verbinde neu …": "reconnecting …" };\nconst REST_SRC_EN = { gemessen: "measured", Gurt: "strap" };'],

  // Ruhepuls
  ['`Abbrechen · ${Math.floor(left / 60)}', '`Cancel · ${Math.floor(left / 60)}'],
  ['!restNow ? "Ruhepuls messen"', '!restNow ? "Measure resting HR"'],
  ['`Ruhepuls ${restNow.bpm} · neu messen` : `Ruhepuls ${restNow.bpm}`', '`Resting HR ${restNow.bpm} · measure again` : `Resting HR ${restNow.bpm}`'],
  ['"Messung abgebrochen: Gurt getrennt"', '"Measurement cancelled: strap disconnected"'],
  ['"Messung ungültig: zu wenig Werte vom Gurt"', '"Measurement invalid: too few values from the strap"'],
  ['`Messung ungültig: ${bpm} bpm`', '`Measurement invalid: ${bpm} bpm`'],
  ['`Ruhepuls gemessen: ${bpm} bpm`', '`Resting HR measured: ${bpm} bpm`'],
  ['"Messung abgebrochen"', '"Measurement cancelled"'],
  ['"Erst den Pulsgurt verbinden"', '"Connect the heart rate strap first"'],
  ['"Zwei Minuten ruhig sitzen"', '"Sit still for two minutes"'],

  // Health, Alarme, Daily Dose
  ['`Puls aus Health nachgetragen: ${fmtT(r.first)}', '`Heart rate filled in from Health: ${fmtT(r.first)}'],
  ['`Puls aus Apple Health nachgetragen · ${fill.length} min`', '`Heart rate filled in from Apple Health · ${fill.length} min`'],
  ['"Mitteilungen in den iPhone-Einstellungen erlauben"', '"Allow notifications in the iPhone settings"'],
  ['"Alarme aus"', '"Alarms off"'],
  ['"Tiefalarm · nebel." : "Hochalarm · nebel."', '"Low alarm · nebel." : "High alarm · nebel."'],
  ['`Sensor von ${who}: ${bgv(a.v)} ${UL()}. Simulierter Wert, kein echter Messwert.`', '`${who}\'s sensor: ${bgv(a.v)} ${UL()}. Simulated value, not a real reading.`'],
  ['`${a.kind === "low" ? "Tief" : "Hoch"} · ${who} ${bgv(a.v)} ${UL()} · simuliert`', '`${a.kind === "low" ? "Low" : "High"} · ${who} ${bgv(a.v)} ${UL()} · simulated`'],
  ['"Teilen ging nicht"', '"Sharing did not work"'],
  ['`Daily Dose of T1D #${d.nr} ist da`', '`Daily Dose of T1D #${d.nr} is here`'],
  ['`Heute: ${p ? p.name : "neue Person"}, ${ksModeTxt(d.mode)}. Ein Tag, ein Versuch.`', '`Today: ${p ? p.name : "new person"}, ${ksModeTxt(d.mode)}. One day, one attempt.`'],

  // Ereignisse der Gurt-Engine
  ['"Puls vom Gurt — du bewegst die Person"', '"Heart rate from strap — you move the person"'],
  ['"Kein Puls vom Gurt — Bewegung wieder simuliert"', '"No heart rate from strap — movement simulated again"'],
];

const POST = [
  ["Saved only in this browser.", "Saved only on this iPhone."],
  // Rechtsseite der App gibt es nur deutsch (www/rechtliches.html)
  ['<a href="legal.html">Imprint · Privacy · Licenses</a>', '<a href="../rechtliches.html">Imprint · Privacy · Licenses (German)</a>'],
];

// Gemeinsamer Spielstand: die Website trennt die Sprachen ("nebel.en.…"), die App nicht.
const SHARED_STATE = /^"nebel\./;

function swap(html, list, label) {
  for (const [find, repl, count = 1] of list) {
    const n = html.split(find).length - 1;
    if (n !== count) throw new Error(`app-en ${label}: Anker ${n}× statt ${count}× gefunden:\n  ${find.split("\n")[0].slice(0, 100)}`);
    html = html.split(find).join(repl);
  }
  return html;
}

/** Deutsche App-Seite (gepatcht, Platzhalter gefuellt) -> englische. missing: Website-Paare ohne Treffer. */
export function toEnglish(html) {
  html = swap(html, PRE, "PRE");
  const missing = [];
  for (const [de, en] of [...PAIRS].sort((a, b) => b[0].length - a[0].length)) {
    if (SHARED_STATE.test(de)) continue;
    if (!html.includes(de)) { missing.push(de); continue; }
    html = html.split(de).join(en);
  }
  return { html: swap(html, POST, "POST"), missing };
}
