/**
 * Nebel-Kalibrierung: bewusste, belegte Abweichungen von den Quellwerten.
 *
 * Die Engine rechnet ExtHovorka exakt so wie die Referenzimplementierung —
 * das prueft der Orakelabgleich, und der braucht die unveraenderten
 * Quellwerte. Wo ein Quellwert nachweislich nicht zur Wirklichkeit passt,
 * wird er HIER korrigiert, an genau einer Stelle, mit Beleg.
 *
 *   Quelle:  withPopulationConstants(subject)   — Orakel, Tests der Gleichungen
 *   Nebel:   nebelParameters(subject)           — App, Viewer, Kalibrierskripte
 *
 * Jeder Eintrag steht auch in docs/20_Parameter_Registry.md, Abschnitt 7.
 * Regel aus der Parameterpolitik: ein Wert ist entweder Quelle oder Nebel,
 * nie beides zugleich, und die Quelle bleibt immer abrufbar.
 */

import { withPopulationConstants, type Parameters, type SubjectParameters } from "./parameters.js";
import { basalEquilibrium, derivatives, glucoseFrom, initialState, restingStateAt } from "./model.js";
import { rk4Step } from "./solver.js";
import type { StateVector } from "./state.js";
import type { SimEvent } from "./events.js";
import { mealInputsAt } from "./nutrition.js";
import { flatBasalProfile, insulinInputAt } from "./pump.js";
import { basalRateToMUPerMin } from "./units.js";

export const NEBEL_CALIBRATION = {
  /**
   * Plasma -> Interstitium [min]. Quelle 15 min. ISPAD: 5–10 min physiologische
   * Verzoegerung; Vettoretti 2019: tau 3,8 min (IQR 2,39–5,37). Zulaessig ohne
   * Nebenwirkung, weil IG von keinem anderen Zustand gelesen wird.
   * Widerspruchspruefung W9.
   */
  tsub: 5,
  /**
   * Subkutane Insulinaufnahme [min], fuer alle Subjekte gleich. Quelle 58–131 min
   * (Median 109). Fachinformation Insulin aspart (NovoRapid) 5.1/5.2: Maximum nach
   * 1–3 h, Wirkdauer 3–5 h. 26.09. auf 50 min gesetzt (Nachtrag 9). Nachgeprueft
   * 25.11. im nachgerechneten Clamp, 0,2 U/kg, Median der 20: mit 50 min wirkt
   * Insulin am staerksten nach 91 min, gemessen sind ~131 min (Heise et al. 2017,
   * doi 10.1007/s40262-017-0514-8, gepoolt, aus Differenzen zurueckgerechnet).
   * Mit 70 min: Wirkmaximum 110 min, 1 U senkt am staerksten nach 1,2 h,
   * Tiefpunkt 4,4 h, nach 6 h noch 13 % der Wirkung (check-adapter). 70 ist der
   * groesste Wert, der die Fachinformation (Tiefpunkt <= 5 h), die 6-h-Pruefung
   * (< 15 %) und die Taplin-Gegenprobe haelt; 90 traefe den Clamp (128 min), der
   * Tiefpunkt kaeme dann erst nach 5,3 h. Die Plasmaspitze kommt nach 79 min
   * (Fachinformation 40, Heise ~66); Vorrang hat die Wirkung. Das
   * Basalgleichgewicht haengt nicht von tmaxI ab. Changelog Nachtrag 49.
   */
  tmaxI: 70,
  /**
   * Bewegung: Muskelaufnahme proportional zu G, bezogen auf 6 mmol/L. In der Quelle
   * ist sie ein fester Fluss, ein Training senkt dann aus 170 so viel wie aus 108.
   * Yardley 2013 (PMC3579339), 45 min Laufband bei 60 % VO2max, Basal halbiert:
   * 9,2 -> 5,8 mmol/L (−37 %, −61 mg/dL). Bei Ruhe wirkungslos (EEfast = 0),
   * das Basalgleichgewicht bleibt. Changelog Nachtrag 44.
   */
  exGlucoseRef: 6,
  /**
   * Bewegung × Insulin: insulinabhaengige Verwertung x2·Q2 × (1 + 1,8 · Belastung),
   * Belastung = EElong auf den Anteil der HF-Reserve normiert, gut 15 min verzoegert,
   * hoechstens bis VT_HRR und oberhalb mit (1 − EEhigh) abnehmend (NEBEL-ANNAHME).
   * Nur die Verwertung, nicht der Transport x1: sonst verschiebt Bewegung Glukose nur
   * ins periphere Kompartiment, und nach dem Training kommt sie in 30 min zurueck.
   * Schiavon et al. 2021 (doi 10.1152/ajpendo.00084.2021), Tracer-Clamp, 60 min bei
   * 65 % VO2max: bei T1D +81 bis +155 % insulinabhaengig, verzoegert; insulin-
   * unabhaengig +66 bis +82 % sofort. Mitte +118 % bei 0,65 -> 1,8. In der Quelle traegt
   * nur p5 diesen Weg, rund 2 %. Ohne Bolus faengt calibrateExercise das ueber k ab;
   * mit Insulin an Bord faellt der Wert dann staerker (T1DEXI). Changelog Nachtrag 45.
   */
  exInsulinGain: 1.8,
  /**
   * Harte Belastung: Leberantwort oberhalb der Schwelle (EEhigh), Quelle 8,23, × 1,5.
   * Sigal et al. 1994 (doi 10.1210/jcem.79.4.7962273), T1D, Insulin konstant i.v.,
   * 12,8 min bei 89–98 % VO2max: aus 5,4 mmol/L Spitze +27 mg/dL nach 6 min Erholung,
   * aus 8,6 +22, beide nach 120 min noch erhoeht. Mit der Pulskinetik der App und den
   * Quellwerten im Median nur +15 und 0; mit × 1,5 +35 und +15, nach 120 min +23 und
   * +15. Moderat (unter VT_HRR) unveraendert. Offen: Mitchell et al. 1988
   * (doi 10.2337/diacare.11.4.311), 80 % VO2max, +41 mg/dL; 80 % liegt bei den
   * meisten Datensaetzen noch unter VT_HRR (Median 0,79). Changelog Nachtrag 51.
   */
  p2: 12.345,
} as const satisfies Partial<Record<keyof Parameters, number>>;

/** Kalibrierung auf einen vollstaendigen Parametersatz anwenden. Veraendert die Eingabe nicht. */
export const applyNebelCalibration = (p: Parameters): Parameters => ({ ...p, ...NEBEL_CALIBRATION });

/**
 * Akute Bewegungsantwort, je Koerper. Die Quellwerte p3/p4 (Glukoseaufnahme in
 * den Muskel) streuen so stark, dass dieselbe Stunde bei 55 % HRR je nach Subjekt
 * 5 % bis 83 % der Glukose abbaut, ohne Bewegung (P2) sogar leicht steigt.
 * Belege: DirecNet 2005 (Tsalikian et al., PMC2258153), 75 min bei ~55 % VO2max mit Basal weiter:
 * 82 % fallen um mindestens 25 %, 22 % auf 60 mg/dL oder tiefer. T1DEXI 2023:
 * aerob −18 ± 39 mg/dL in ~30 min, Intervall −14, Kraft −9 (grosse Streuung).
 * Kalibriert wird ein gemeinsamer Faktor k auf p3 und p4 (nicht p5, die
 * Nachwirkung haengt daran): im Basalgleichgewicht bei 6 mmol/L faellt die
 * Glukose in 60 min bei 55 % HRR um floor + span·(1 − e^(−eigen/scale)), also
 * 20–60 %. Die Reihenfolge der Koerper bleibt, die Extreme werden gestaucht.
 * Changelog Nachtrag 43, Registry Abschnitt 7.
 */
export const EXERCISE_CALIBRATION = {
  hrr: 0.55, minutes: 60, glucoseMmolL: 6, floor: 0.25, span: 0.22, scale: 0.35,
} as const;

/** Relativer Glukoseabfall nach `minutes` bei `hrr`, mit p3/p4 ×k, aus dem Gleichgewicht z0. */
export const exerciseDrop = (
  p: Parameters, k: number, hrr: number = EXERCISE_CALIBRATION.hrr, minutes: number = EXERCISE_CALIBRATION.minutes,
  basal = basalEquilibrium(p, EXERCISE_CALIBRATION.glucoseMmolL), z0: StateVector = initialState(p, basal),
): number => {
  const q = { ...p, p3: p.p3 * k, p4: p.p4 * k };
  const inp = { uFastCarbs: 0, uSlowCarbs: 0, uHR: p.HRrest + hrr * (p.HRmax - p.HRrest), uInsulin: basal };
  let z = z0;
  for (let t = 0; t < minutes; t++) z = rk4Step(derivatives, z, t, 1, q, inp);
  return 1 - z[6]! / z0[6]!;   // G = Q1/VG, das Verhaeltnis genuegt
};

/** p3/p4 so skalieren, dass die Stunde bei 55 % HRR das Ziel aus EXERCISE_CALIBRATION trifft. */
export const calibrateExercise = (p: Parameters): Parameters => {
  const c = EXERCISE_CALIBRATION, basal = basalEquilibrium(p, c.glucoseMmolL), z0 = initialState(p, basal);
  const drop = (k: number) => exerciseDrop(p, k, c.hrr, c.minutes, basal, z0);
  // Rangfolge aus den Quellwegen p3/p4; der Insulinweg (exInsulinGain) zaehlt erst im k
  const own = exerciseDrop({ ...p, exInsulinGain: 0 }, 1, c.hrr, c.minutes, basal, z0);
  const target = c.floor + c.span * (1 - Math.exp(-Math.max(0, own) / c.scale));
  let lo = Math.log(0.02), hi = Math.log(50);   // Abfall steigt monoton mit k
  for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (drop(Math.exp(m)) < target) lo = m; else hi = m; }
  const k = Math.exp((lo + hi) / 2);
  return { ...p, p3: p.p3 * k, p4: p.p4 * k };
};

/**
 * Insulinwirkung je Person neu verteilt, damit Mahlzeiten so hoch steigen wie gemessen.
 *
 * Befund: Nach 37 g (Trinkmahlzeit, 10 g Eiweiss, 4 g Fett, Bolus 10 min vorher)
 * steigt die Glukose bei Erwachsenen um 105 ± 42 mg/dL, ohne AID 97 ± 44, Spitze nach
 * 81 ± 27 min (Hirsch et al. 2024, doi 10.2337/dc24-0838). Mit den Quellsaetzen nur
 * um 48 ± 17. Die Saetze schieben Glukose sehr schnell ins periphere Kompartiment
 * (Transport SIT = kb1/ka1, Median 121·10⁻⁴; die Nominalwerte des py-mgipsim-Reglers
 * 51,2) und verwerten sie dort langsam (SID 1,1 gegen 8,2). Das puffert wie ein
 * doppelt so grosses Verteilungsvolumen. Ein Tausch gegen die Nominalwerte hilft
 * nicht: Basalrate und KE-Faktor der Person passten dann nicht mehr (Nachtrag 49).
 *
 * Darum: Transport kb1 × `transport` fuer alle. Je Person werden Verwertung kb2 und
 * Leberhemmung kb3 so nachgestellt, dass zwei Dinge der Person gleich bleiben: die
 * Basalrate, die 6 mmol/L haelt, und der Bolus, der die Testmahlzeit nach 5 h
 * ausgleicht. Basalrate und KE-Faktor bleiben damit gueltig; anders wird der Verlauf
 * dazwischen. p5 wird durch den kb2-Faktor geteilt, damit der kurze Bewegungsweg
 * p5·x2 im Gleichgewicht gleich bleibt.
 *
 * Leitplanken: Die Leberhemmung im Gleichgewicht sinkt hoechstens auf die Haelfte,
 * und 1 U ohne Essen erreicht ihren Tiefpunkt nicht spaeter als nach 5 h
 * (Fachinformation aspart: Wirkdauer 3–5 h) oder als in der Quelle. Wo eine greift,
 * wird der Transport nur so weit gesenkt, wie sie es zulaesst (4 von 20).
 *
 * `transport` ist an Hirsch ohne AID kalibriert (Nebel hat keins): Anstieg 100 ± 28,
 * Spitze nach 63 min. 1 U senkt im Median 34 statt 30 mg/dL. Changelog Nachtrag 50.
 */
export const SENSITIVITY_CALIBRATION = {
  transport: 0.25,
  glucoseMmolL: 6,
  meal: { fastCarbsG: 37, fatG: 4, proteinG: 10 },
  bolusLeadMin: 10,
  balanceMin: 300,
  liverKeep: 0.5,
  nadirMaxMin: 300,
} as const;

/** Glukose [mmol/L] je Minute ab dem Gleichgewicht, ohne Sensor. basal in mU/min. */
const probe = (p: Parameters, basal: number, events: readonly SimEvent[], minutes: number): number[] => {
  const pump = flatBasalProfile(basal / basalRateToMUPerMin(1));
  let z = restingStateAt(p, SENSITIVITY_CALIBRATION.glucoseMmolL, basal);
  const G = [glucoseFrom(z[6]!, p.VG)];
  for (let t = 0; t < minutes; t++) {
    const m = mealInputsAt(t, 1, events);
    z = rk4Step(derivatives, z, t, 1, p, {
      uFastCarbs: m.uFastCarbs, uSlowCarbs: m.uSlowCarbs, uProteinGlucose: m.uProteinGlucose,
      siFactor: m.siFactor, uHR: p.HRrest, uInsulin: insulinInputAt(t, 1, pump, events),
    });
    G.push(glucoseFrom(z[6]!, p.VG));
  }
  return G;
};

/** Nullstelle nach Illinois (Regula falsi); NaN, wenn f an den Raendern dasselbe Vorzeichen hat. */
const root = (f: (x: number) => number, lo: number, hi: number, iterations = 60): number => {
  let flo = f(lo), fhi = f(hi), side = 0;
  if (flo * fhi > 0) return Number.NaN;
  for (let i = 0; i < iterations; i++) {
    const m = (lo * fhi - hi * flo) / (fhi - flo), fm = f(m);
    if (Math.abs(fm) < 1e-6 || hi - lo < 1e-9) return m;
    if (fm * fhi > 0) { hi = m; fhi = fm; if (side === -1) flo /= 2; side = -1; }
    else { lo = m; flo = fm; if (side === 1) fhi /= 2; side = 1; }
  }
  return (lo + hi) / 2;
};

/** Testmahlzeit mit Bolus `units` zur Minute 0; Rest = Glukose nach balanceMin minus beim Essen [mmol/L]. */
const mealRest = (p: Parameters, basal: number, units: number): number => {
  const S = SENSITIVITY_CALIBRATION;
  const ev: SimEvent[] = [{ kind: "meal", t: S.bolusLeadMin, fastCarbsG: S.meal.fastCarbsG, slowCarbsG: 0, fatG: S.meal.fatG, proteinG: S.meal.proteinG }];
  if (units > 0) ev.unshift({ kind: "bolus", t: 0, units });
  const g = probe(p, basal, ev, S.bolusLeadMin + S.balanceMin);
  return g[g.length - 1]! - g[S.bolusLeadMin]!;
};

/** 1 U ohne Essen: Tiefpunkt [min] innerhalb von 8 h. */
const oneUnitNadir = (p: Parameters, basal: number): number => {
  const g = probe(p, basal, [{ kind: "bolus", t: 0, units: 1 }], 480);
  let k = 0;
  for (let i = 1; i < g.length; i++) if (g[i]! < g[k]!) k = i;
  return k;
};

export interface SensitivityFit {
  parameters: Parameters;
  /** Faktoren auf kb1 (Transport), kb2 (Verwertung), kb3 (Leberhemmung). */
  transport: number; utilisation: number; liver: number;
}

/** Die Neuanpassung samt Faktoren. Rechnet je Person einige Dutzend kurze Verlaeufe. */
export const fitSensitivity = (p: Parameters): SensitivityFit => {
  const S = SENSITIVITY_CALIBRATION, G0 = S.glucoseMmolL;
  const basal = basalEquilibrium(p, G0);
  const units = root((u) => mealRest(p, basal, u), 0, 20);
  const liverSrc = restingStateAt(p, G0, basal)[5]!, nadirSrc = oneUnitNadir(p, basal);

  // kb3 so, dass dieselbe Basalrate 6 mmol/L haelt; der Bedarf faellt mit kb3
  const withLiver = (q: Parameters): Parameters | undefined => {
    const l = root((x) => basalEquilibrium({ ...q, kb3: p.kb3 * Math.exp(x) }, G0) - basal, Math.log(1e-3), Math.log(1e3));
    return Number.isNaN(l) ? undefined : { ...q, kb3: p.kb3 * Math.exp(l) };
  };
  const at = (a1: number, a2: number) => withLiver({ ...p, kb1: p.kb1 * a1, kb2: p.kb2 * a2, p5: p.p5 / a2 });
  // kb2 so, dass derselbe Bolus die Mahlzeit ausgleicht; mehr Verwertung -> weniger Rest
  const fitAt = (a1: number): SensitivityFit | undefined => {
    const l = root((x) => { const q = at(a1, Math.exp(x)); return q ? mealRest(q, basal, units) : -1; }, Math.log(0.3), Math.log(30));
    const q = Number.isNaN(l) ? undefined : at(a1, Math.exp(l));
    if (!q) return undefined;
    if (restingStateAt(q, G0, basal)[5]! < S.liverKeep * liverSrc) return undefined;
    if (oneUnitNadir(q, basal) > Math.max(S.nadirMaxMin, nadirSrc)) return undefined;
    return { parameters: q, transport: a1, utilisation: Math.exp(l), liver: q.kb3 / p.kb3 };
  };

  const full = fitAt(S.transport);
  if (full) return full;
  // Leitplanke greift: kleinste Senkung suchen, die sie haelt (1 = Quelle haelt immer)
  let lo = Math.log(S.transport), hi = 0, best: SensitivityFit = { parameters: p, transport: 1, utilisation: 1, liver: 1 };
  for (let i = 0; i < 10; i++) {
    const m = (lo + hi) / 2, r = fitAt(Math.exp(m));
    if (r) { hi = m; best = r; } else lo = m;
  }
  return best;
};

/** Neuanpassung der Insulinwirkung, siehe SENSITIVITY_CALIBRATION. Veraendert die Eingabe nicht. */
export const calibrateSensitivity = (p: Parameters): Parameters => fitSensitivity(p).parameters;

const cache = new WeakMap<SubjectParameters, Parameters>();

/** Der Parametersatz, mit dem Nebel rechnet: Quellsubjekt, Populationskonstanten, Kalibrierung. */
export const nebelParameters = (s: SubjectParameters): Parameters => {
  let p = cache.get(s);
  if (!p) cache.set(s, p = calibrateExercise(calibrateSensitivity(applyNebelCalibration(withPopulationConstants(s)))));
  return p;
};
