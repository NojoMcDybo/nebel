/**
 * Pruefstand: Wie schwer ist ein gespielter Alltag?
 *
 * Spielt alle 20 Personen ueber TAGE Tage mit fester Strategie durch die App-Engine
 * (app/adapter.js, nur lesend) und vergleicht mit echten Kennzahlen. Beide
 * Spielweisen sehen dieselben Mahlzeiten (gepaarter Vergleich, eigener Zufall):
 *
 *   gewissenhaft  Bolus zur Mahlzeit nach KE-Faktor; Korrektur ab 200 mg/dL auf 120,
 *                 hoechstens alle 3 h und nur mit weniger als 1 U aktivem Insulin;
 *                 bei Bewegungswarnung unter 140 mg/dL 20 g; Tief unter 70 mit 15 g,
 *                 laufende Bewegung dann abbrechen
 *   naiv          nur Mahlzeitenbolus und Tief behandeln
 *
 * Tag: Fruehstueck 30–60 g, Mittag 50–90 g, Abend 50–100 g, jeden zweiten Tag ein
 * Snack; Schlaf 23–7 Uhr; Bewegung aus dem Tagesplan der Engine. Gemessen am
 * Blutwert, der erste Tag zaehlt als Einschwingen nicht mit.
 *
 * Vergleich: Erwachsene mit CGM im DPV-Register (Sandig et al. 2020,
 * doi 10.1089/dia.2020.0019, n = 233): ab 30 J. im Ziel 54 %, unter 70 7 %,
 * ueber 180 38 %, CV 36 %; unter 30 J. 49 / 5 / 46 / 37 %.
 *
 * Korridor (Changelog Nachtrag 51, gesetzt am 15-Tage-Lauf vom 07.12.2026: Standard
 * gewissenhaft 70 % im Ziel, CV 41 %, naiv 59 %; Abstand 11 bzw. 14 Punkte):
 *   Standard gewissenhaft im Ziel 60–80 %, CV 33–46 %; Standard naiv 45–70 %;
 *   Abstand gewissenhaft – naiv in beiden Modi mindestens 5 Punkte;
 *   gewissenhaft nie bewusstlos, naiv mindestens einmal (Bewegung ohne Vorkehrung
 *   kann umwerfen). Ausserhalb: Exitcode 1.
 *
 * Aufruf: npm run pruefstand [-- TAGE]      baut dist/engine.cjs, dauert einige Minuten
 */
const fs = require("fs"), path = require("path");
const root = path.resolve(__dirname, "../..");
global.window = {}; global.performance = { now: () => 0 };
window.Nebel = require(path.join(root, "engine/dist/engine.cjs"));
const dir = path.join(root, "engine/vendor/py-mgipsim/pymgipsim/VirtualPatient/Models/T1DM/ExtHovorka/Patients");
if (!fs.existsSync(dir)) { console.error("Subjektparameter fehlen. Erst 'npm run oracle:fetch' ausfuehren."); process.exit(1); }
window.SUBJECTS = fs.readdirSync(dir).filter((f) => f.endsWith(".json"))
  .sort((a, b) => +a.match(/\d+/)[0] - +b.match(/\d+/)[0])
  .map((f) => {
    const r = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")), m = r.model_parameters, d = r.demographic_info;
    return { id: f.replace(".json", ""),
      subject: { kb1: m.kb1, kb2: m.kb2, kb3: m.kb3, EGP0: m.EGP0, F01: m.F01, tmaxI: m.tmaxI, p3: m.p3, p4: m.p4, p5: m.p5,
                 BW: m.BW, HRrest: m.HRrest, HRmax: m.HRmax, VG: m.VG, VI: m.VI, VT_HRR: m.VT_HRR },
      therapy: { basalRateUPerH: d.basal, carbRatioGPerU: d.carb_insulin_ratio, correctionFactor: d.correction_bolus },
      demo: { BW: d.body_weight, HbA1c: d.HbA1c } };
  });
(0, eval)(fs.readFileSync(path.join(root, "app/adapter.js"), "utf8") + "\nglobalThis.__Engine = Engine;");
const Engine = globalThis.__Engine, N = window.Nebel;
const U = (s, k) => N.uniformAt(s, k);

function play(subj, days, careful, variability) {
  const eng = new Engine(1000 + subj, subj);
  eng.variability = variability;
  const s0 = 50000 + subj * 131, ICR = eng.therapy.carbRatioGPerU, CF = eng.therapy.correctionFactor;
  const plan = [];
  for (let d = 0; d < days; d++) {
    const b = d * 1440, k = d * 50;
    plan.push({ t: b + 450 + Math.round(60 * U(s0, k + 1) - 30), g: 30 + Math.round(30 * U(s0, k + 2)), type: U(s0, k + 3) < 0.5 ? "fast" : "mixed" });
    plan.push({ t: b + 750 + Math.round(90 * U(s0, k + 4) - 45), g: 50 + Math.round(40 * U(s0, k + 5)), type: "mixed" });
    plan.push({ t: b + 1140 + Math.round(90 * U(s0, k + 6) - 45), g: 50 + Math.round(50 * U(s0, k + 7)), type: U(s0, k + 8) < 0.35 ? "fatty" : "mixed" });
    if (U(s0, k + 9) < 0.5) plan.push({ t: b + 960 + Math.round(60 * U(s0, k + 10)), g: 15 + Math.round(15 * U(s0, k + 11)), type: "fast" });
  }
  plan.sort((a, b) => a.t - b.t);
  let pi = 0, lastBolus = -1e9, lastTreat = -1e9, ev0 = 0;
  const end = 7 * 60 + days * 1440;
  while (eng.s.t < end) {
    const t = eng.s.t, m = t % 1440;
    if (m === 23 * 60) eng.sleepAlarm("sleep", true);
    if (m === 7 * 60) eng.sleepAlarm("wake");
    while (pi < plan.length && plan[pi].t <= t) {
      const p = plan[pi++];
      eng.logMeal(p.g, p.type); eng.injectBolus(p.g / ICR, 1, 0); lastBolus = t;
    }
    if (t % 5 === 0) {
      const v = eng.lastSensor;
      if (v < 70 && t - lastTreat >= 15) { eng.logMeal(15, "fast"); lastTreat = t; if (careful) eng.stopActivity(); }
      if (careful && v > 200 && t - lastBolus >= 180 && eng.iob() < 1) { eng.injectBolus(Math.max(0, (v - 120) / CF), 1, 0); lastBolus = t; }
    }
    if (careful) for (; ev0 < eng.events.length; ev0++) {
      const e = eng.events[ev0];
      if (e.kind === "warn" && eng.lastSensor < 140) eng.logMeal(20, "fast");
    }
    eng.step();
  }
  const g = eng.trace.filter((p) => p.t >= 7 * 60 + 1440).map((p) => p.G);
  const frac = (f) => g.filter(f).length / g.length;
  const mean = g.reduce((a, b) => a + b, 0) / g.length;
  const sd = Math.sqrt(g.reduce((a, b) => a + (b - mean) ** 2, 0) / g.length);
  return { tir: frac((x) => x >= 70 && x <= 180), tbr: frac((x) => x < 70), tbr54: frac((x) => x < 54), tar: frac((x) => x > 180),
           cv: sd / mean, min: Math.min(...g),
           out: eng.events.filter((e) => e.kind === "emg" && e.sev !== "ok" && e.t >= 7 * 60 + 1440).length };
}

const DAYS = Math.max(2, +(process.argv[2] || 15));
const med = (a) => { const s = [...a].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pct = (x) => (100 * x).toFixed(1).padStart(5);
console.log(`${DAYS} Tage (erster weggelassen), ${window.SUBJECTS.length} Personen; Median [Min–Max] ueber Personen, Blutwert`);
console.log("Bedingung".padEnd(28), "  im Ziel          <70 [max]      <54    >180     CV    tiefster  bewusstlos");
const tirOf = {}, res = {};
for (const [name, careful, varb] of [
  ["Standard, gewissenhaft", true, false], ["Standard, naiv", false, false],
  ["Ganzer Alltag, gewissenhaft", true, true], ["Ganzer Alltag, naiv", false, true],
]) {
  const r = window.SUBJECTS.map((_, s) => play(s, DAYS, careful, varb)), c = (k) => r.map((x) => x[k]);
  tirOf[name] = c("tir"); res[name] = { tir: med(c("tir")), cv: med(c("cv")), out: c("out").reduce((a, b) => a + b, 0) };
  console.log(name.padEnd(28), `${pct(med(c("tir")))} [${pct(Math.min(...c("tir")))}–${pct(Math.max(...c("tir")))}]`,
    `${pct(med(c("tbr")))} [${pct(Math.max(...c("tbr")))}]`, pct(med(c("tbr54"))), "", pct(med(c("tar"))), "", pct(med(c("cv"))),
    med(c("min")).toFixed(0).padStart(7), String(c("out").reduce((a, b) => a + b, 0)).padStart(8));
}
const gap = (a, b) => med(tirOf[a].map((x, i) => x - tirOf[b][i]));
console.log(`Abstand gewissenhaft – naiv (Median je Person, Punkte im Ziel): Standard ${(100 * gap("Standard, gewissenhaft", "Standard, naiv")).toFixed(1)},`,
  `ganzer Alltag ${(100 * gap("Ganzer Alltag, gewissenhaft", "Ganzer Alltag, naiv")).toFixed(1)}`);
console.log("Echt (DPV, Sandig 2020): ab 30 J. im Ziel 54, <70 7, >180 38, CV 36; unter 30 J. 49 / 5 / 46 / 37");
const S = "Standard, ", A = "Ganzer Alltag, ", bad = [];
const want = (name, cond) => { if (!cond) bad.push(name); };
want("Standard gewissenhaft im Ziel 60–80 %", res[S + "gewissenhaft"].tir >= 0.6 && res[S + "gewissenhaft"].tir <= 0.8);
want("Standard gewissenhaft CV 33–46 %", res[S + "gewissenhaft"].cv >= 0.33 && res[S + "gewissenhaft"].cv <= 0.46);
want("Standard naiv im Ziel 45–70 %", res[S + "naiv"].tir >= 0.45 && res[S + "naiv"].tir <= 0.7);
want("Abstand gewissenhaft – naiv mindestens 5 Punkte", gap(S + "gewissenhaft", S + "naiv") >= 0.05 && gap(A + "gewissenhaft", A + "naiv") >= 0.05);
want("gewissenhaft nie bewusstlos", res[S + "gewissenhaft"].out === 0 && res[A + "gewissenhaft"].out === 0);
want("naiv mindestens einmal bewusstlos", res[S + "naiv"].out + res[A + "naiv"].out > 0);
console.log(bad.length ? "Korridor VERLETZT: " + bad.join("; ") : "Korridor eingehalten");
if (bad.length) process.exitCode = 1;
