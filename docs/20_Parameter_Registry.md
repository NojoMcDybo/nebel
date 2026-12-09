# Nebel — Parameter Registry V1 (ExtHovorka)

Stand: 2026-09-26 (Abschnitt 8 Fett und Eiweiß neu)
Quelle aller Werte: ExtHovorka / py-mgipsim, 20 virtuelle Patienten (`Patient_1..20.json`)
Ranges sind **beobachtete Werte über diese 20 Subjekte**, keine publizierten Populationsverteilungen. Das ist ein Unterschied und wird nicht verwischt.

Kalibrierstatus-Legende:
- **Q** = Quellwert, unverändert übernommen
- **QF** = Quellwert, populationsfest (in allen 20 Subjekten identisch)
- **N** = Nebel-Annahme, von uns gesetzt
- **X** = im Quellmodell vorhanden, aber unbenutzt — nicht portieren

---

## 1. Subjektspezifische Parameter (16)

| Parameter | Einheit | Bedeutung | min | median | max | Status |
|---|---|---|---|---|---|---|
| `kb1` | 1/min² pro mU/L | Verstärkung Insulinwirkung Transport | 2.577e-5 | 7.286e-5 | 1.163e-4 | Q — **im Nebel-Parametersatz je Person neu verteilt (N, seit 07.12.2026, Abschnitt 7)** |
| `kb2` | 1/min² pro mU/L | Verstärkung Insulinwirkung Utilisation | 5.048e-6 | 6.452e-6 | 1.018e-5 | Q — **im Nebel-Parametersatz je Person neu verteilt (N, seit 07.12.2026, Abschnitt 7)** |
| `kb3` | 1/min pro mU/L | Verstärkung Insulinwirkung EGP-Suppression | 1.898e-4 | 8.254e-4 | 1.710e-3 | Q — **im Nebel-Parametersatz je Person neu verteilt (N, seit 07.12.2026, Abschnitt 7)** |
| `EGP0` | mmol/min | Endogene Glukoseproduktion bei null Insulinwirkung | 0.563 | 1.547 | 2.875 | Q |
| `F01` | mmol/min/kg | Nicht-insulinabhängige Glukoseaufnahme pro kg | 2.444e-3 | 8.425e-3 | 2.037e-2 | Q |
| `tmaxI` | min | Zeitkonstante der subkutanen Insulinabsorption | 57.9 | 109.0 | 130.7 | Q — **im Nebel-Parametersatz 70 min für alle (N, an Fachinformation und Clamp kalibriert, Abschnitt 7)** |
| `p3` | mmol/min | Bewegungsgetriebener Glukosefluss ins periphere Kompartiment | 1.886 | 9.699 | 25.72 | Q |
| `p4` | mmol/min | Bewegungsgetriebener peripherer Verbrauch | 1.598 | 2.851 | 4.844 | Q |
| `p5` | mmol | Verlängerter Nacheffekt der Belastung (über `x2`) | 0.944 | 3.212 | 5.169 | Q |
| `BW` | kg | Körpergewicht | 61.5 | 73.3 | 88.2 | Q |
| `HRrest` | bpm | Ruheherzfrequenz | 54.8 | 66.0 | 77.7 | Q |
| `HRmax` | bpm | Maximale Herzfrequenz | 187.2 | 194.6 | 203.6 | Q |
| `VG` | L | Verteilungsvolumen Glukose | 9.84 | 11.72 | 14.10 | Q |
| `VI` | L | Verteilungsvolumen Insulin | 7.38 | 8.79 | 10.58 | Q |
| `VT_HRR` | – | Ventilatorische Schwelle als Anteil der HF-Reserve | 0.640 | 0.786 | 0.866 | Q |
| `beta` | – | **Unbenutzt** — Rest des alten Exercise-Modells | 2.636 | 5.067 | 6.898 | X |

Bemerkenswert für Nebel: Die individuelle Bewegungsantwort variiert fast ausschließlich über `p3`, `p4`, `p5`, `HRrest`, `HRmax` und `VT_HRR`. `p3` spannt den Faktor 13 zwischen dem schwächsten und dem stärksten Responder — das ist die quantitative Grundlage für die im Risk Review geforderte „heterogene Reaktion auf Belastung".

## 2. Populationsfeste Parameter (19)

| Parameter | Einheit | Bedeutung | Wert | Status |
|---|---|---|---|---|
| `ke` | 1/min | Insulin-Eliminationsrate | 0.138 | QF |
| `k12` | 1/min | Transferrate peripher → zentral | 0.066 | QF |
| `ka1` | 1/min | Abklingrate Insulinwirkung Transport | 0.006 | QF |
| `ka2` | 1/min | Abklingrate Insulinwirkung Utilisation | 0.06 | QF |
| `ka3` | 1/min | Abklingrate Insulinwirkung EGP | 0.03 | QF |
| `AG` | – | Bioverfügbare Kohlenhydratfraktion | 0.8 | QF |
| `tmaxG` | min | Zeitkonstante langsame KH-Absorption | 40 | QF |
| `tmaxGFast` | min | Zeitkonstante schnelle KH-Absorption | 20 | QF |
| `tsub` | min | Verzögerung Plasma → Interstitium | 15 → **5** | QF / N ⚠ |
| `aSI` | – | Formparameter nichtlineare Insulinsensitivität | −1.9 | QF |
| `b` | mmol/L | Skalenparameter des `tanh`-Mappings | 0.28 | QF |
| `c` | – | Offset des `tanh`-Mappings | 7 | QF |
| `dSI` | – | Verschiebung des `tanh`-Mappings | −12 | QF |
| `p1` | – | EGP-Erhöhung durch moderate Belastung | 2.73 | QF |
| `p2` | – | EGP-Erhöhung durch hochintensive Belastung | 8.23 | QF |
| `p6` | 1/min | Zeitkonstante schnelle Bewegungsantwort | 0.18 | QF |
| `p7` | 1/min | Abklingrate des Nacheffekts (τ 10 min). Bleibt Quelle; der lange Teil der Nachwirkung steht in Abschnitt 9 | 0.1 | QF |
| `p8` | 1/min | Zeitkonstante hochintensiver Pfad | 0.1 | QF |
| `a` | – | **Unbenutzt** — Rest des alten Exercise-Modells | 0.16–0.86 | X |

⚠ **Der einzige Parameter mit zwei Werten — bewusst, und getrennt geführt.**

| | Wert | Verwendung |
|---|---|---|
| Quellwert (ExtHovorka) | 15 min | Engine und Orakelabgleich. Unverändert, sonst wäre Validierungsstufe 0 wertlos |
| Nebel-Kalibrierung | 5 min | Nur in der Anwendung (`app/adapter.js`), für die angezeigte Sensorverzögerung |

Begründung: ISPAD gibt die physiologische Verzögerung mit 5 bis 10 min an, der Quellwert von 15 min liegt darüber. Die Kalibrierung ist damit **besser belegt** als der Quellwert, nicht schlechter.

Zulässig ist der Eingriff, weil `tsub` ausschließlich in die Beobachtungsschicht fällt: `IG` wird von keinem anderen Zustand gelesen, `dIG/dt = (G − IG)/tsub` ist eine Einbahnstraße. Die Physiologie bleibt unberührt, und Abschnitt 8 der Spec führt die Beobachtungsschicht ohnehin als Nebel-Eigenleistung.

Kein Freibrief: Für jeden Parameter **innerhalb** der Physiologie gilt weiterhin, dass der Quellwert unverändert bleibt.

## 3. Modellkonstanten (nicht parametrisiert)

| Konstante | Wert | Bedeutung |
|---|---|---|
| F01-Schwelle | 4.5 mmol/L | Unterhalb: lineare Reduktion der ZNS-Aufnahme |
| Renale Schwelle | 9 mmol/L | Oberhalb: zusätzliche Elimination |
| Renale Steigung | 0.003 | Faktor in `FR` |
| Hyper-SI-Steigung | 0.018 | Faktor in `SIhyper` |
| SI-Normierungspunkt | 5 mmol/L | Bezugspunkt des `tanh`-Mappings |
| Hyper-SI-Bezugspunkt | 5.55 mmol/L | Nullpunkt von `SIhyper` |
| `Q1`-Klammerung | [VG, 32·VG] | Numerischer Schutz, **keine** Physiologie |

## 4. Demografie der 20 Subjekte

| Größe | min | median | max |
|---|---|---|---|
| Körpergewicht (kg) | 61.5 | 73.3 | 88.2 |
| Körpergröße (cm) | 165.5 | 170.4 | 179.8 |
| Basalrate (U/h) | 0.389 | 1.113 | 1.999 |
| Tagesbasal (U) | 6.53 | 16.01 | 35.18 |
| KE-Faktor (g KH pro U) | 14.0 | 18.1 | 24.5 |
| Korrekturfaktor | 27.8 | 48.0 | 74.3 |
| Ruhepuls (bpm) | 54.8 | 66.0 | 77.7 |
| HbA1c (%) | 5.65 | 6.45 | 7.61 |
| Taillenumfang (cm) | 76.2 | 84.6 | 105.5 |

Direkt nutzbar für die Pumpenschicht: Basalrate, KE-Faktor und Korrekturfaktor sind je Subjekt gegeben. Nebel muss keine Therapieparameter erfinden.

Nicht im Datensatz: Alter und Geschlecht. Alle 20 halten mit ihrer Basalrate exakt 108 mg/dL (6,0 mmol/L) — die Raten sind darauf gefittet, echte Tagesschwankung gibt es ohne Eingaben nicht.

Datensatzfehler: Das Feld `total_daily_basal` passt nicht zu `basal` × 24 (Verhältnis 1,02 bis 2,44, bei Patient 1 16,9 gegen 27,3 U). Bedeutung unklar; Nebel nutzt das Feld nicht.

### Verhalten im Nebel-Parametersatz (26.09.2026, Bewegung neu am 09.11., 17.11. und 18.11.2026, Insulin neu am 25.11.2026, Insulinwirkung je Person und harte Belastung neu am 07.12.2026)

Gerechnet aus dem Gleichgewicht bei 108 mg/dL, ohne Sensorfehler. Die Bewegungsspalten enthalten seit 09.11.2026 die lange Nachwirkung (Abschnitt 9), seit 17.11.2026 die Bewegungskalibrierung (Abschnitt 7), seit 18.11.2026 den Herzfrequenzverlauf aus der Kinetik (Abschnitt 11). „60 g" = 24 g schnell + 36 g langsam, Bolus nach KE-Faktor 10 min vorher. „Sport" = 45 min bei 55 % der Herzfrequenzreserve, nüchtern. „Hart" = 20 min bei 90 %.

| P | kg | HbA1c | Basal U/h | 1 U senkt | 60 g + Bolus: Spitze / Tief | 60 g ohne Bolus | Sport moderat | Hart |
|---|---|---|---|---|---|---|---|---|
| 1 | 79 | 6,5 | 1,14 | 28 | 206 / 89 | 266 | −30 | +37 |
| 2 | 74 | 7,6 | 1,45 | 21 | 212 / 96 | 264 | −28 | +60 |
| 3 | 70 | 6,2 | 1,25 | 37 | 220 / 89 | 291 | −46 | +88 |
| 4 | 73 | 6,4 | 0,93 | 41 | 252 / 101 | 343 | −44 | +133 |
| 5 | 64 | 6,9 | 0,77 | 41 | 272 / 97 | 370 | −46 | +42 |
| 6 | 65 | 6,5 | 0,59 | 39 | 205 / 92 | 313 | −45 | +19 |
| 7 | 62 | 7,0 | 2,00 | 22 | 230 / 107 | 277 | −39 | +84 |
| 8 | 68 | 6,9 | 0,73 | 22 | 146 / 98 | 215 | −39 | +31 |
| 9 | 66 | 6,3 | 0,98 | 29 | 231 / 89 | 309 | −29 | +63 |
| 10 | 71 | 6,3 | 0,46 | 32 | 270 / 100 | 371 | −39 | +63 |
| 11 | 84 | 6,2 | 1,77 | 29 | 190 / 90 | 239 | −27 | +57 |
| 12 | 83 | 5,7 | 1,09 | 28 | 199 / 86 | 257 | −36 | +34 |
| 13 | 70 | 7,1 | 1,26 | 30 | 284 / 108 | 356 | −45 | +86 |
| 14 | 77 | 5,8 | 0,51 | 36 | 225 / 78 | 315 | −42 | +38 |
| 15 | 85 | 5,9 | 1,19 | 24 | 213 / 99 | 264 | −43 | +95 |
| 16 | 66 | 6,1 | 0,39 | 37 | 252 / 72 | 377 | −42 | +43 |
| 17 | 81 | 7,2 | 1,50 | 40 | 195 / 95 | 264 | −34 | +23 |
| 18 | 88 | 6,9 | 1,56 | 40 | 180 / 95 | 234 | −39 | +24 |
| 19 | 73 | 6,4 | 1,15 | 35 | 262 / 108 | 343 | −36 | +110 |
| 20 | 75 | 6,7 | 1,00 | 39 | 252 / 101 | 343 | −39 | +95 |
| **Median** | | | | **34** | **223** | **300** | **−39** | **+59** |

Die App bietet zehn davon als Personen an (4, 6, 7, 8, 10, 11, 13, 14, 15, 18), siehe `09_Personen.md`.

Lesart: Die größte Streuung lag in der Bewegungsantwort (Quelle: −2 bis −89 mg/dL bei derselben moderaten Einheit), getragen von `p3`. Seit der Bewegungskalibrierung (Abschnitt 7) sind es −27 bis −46 aus 108; aus höherem Wert und mit Insulin an Bord fällt es mehr. Patient 1, das bisherige Standardsubjekt, ist bei Insulin und moderater Bewegung am schwachen Rand.

Seit 07.12.2026 ist die Insulinwirkung je Person neu verteilt (Abschnitt 7): Basalrate und Mahlzeitenbolus wirken gleich, die Wirkung kommt aber später. Deshalb steigen die Mahlzeiten höher (60 g mit Bolus im Median auf 223 statt 152 mg/dL, ohne Bolus 300 statt 216), und 1 U senkt im Median 34 statt 30 mg/dL. Harte Belastung hebt stärker (Median +33 statt +14, Patient 4 +88), weil die Leber gegen weniger schnell wirkendes Insulin arbeitet. Danach kam `p2` × 1,5 dazu (Abschnitt 7, Changelog Nachtrag 51): Median +59, Patient 4 +133. Geprüft ist das am Sigal-Versuch (13 min bei 93 % aus 97 mg/dL, Median +35, Studie +27); 20 min bei 90 % liegen über der Erschöpfungsdauer dort (12,8 min), die Spalte zeigt darum einen Extremfall.

Einschränkung: Alle 20 Subjekte sind Erwachsene mit HbA1c zwischen 5.7 und 7.6 %. Kinder, Jugendliche und schlecht eingestellte Verläufe sind **nicht** abgedeckt. Das gehört in den Model Validity Envelope und in die Kommunikation gegenüber Nutzern.

Das trifft die Hauptzielgruppe direkt: Eltern von Kindern mit Typ-1-Diabetes sind die größte und am stärksten belastete Angehörigengruppe — und genau deren Situation bildet die Kohorte nicht ab. Kinderphysiologie (höherer Insulinbedarf pro kg, andere Absorptionszeiten, stärkere Variabilität) ist nicht durch Skalierung der Erwachsenenparameter zu erschlagen. V1 simuliert eine erwachsene Person; das muss im UI stehen, nicht im Kleingedruckten.

## 5. Sensorfehlermodell (Beobachtungsschicht)

Zwei Modelle im Code, eines in der Anwendung:

| Konstante | Modell | Verwendung |
|---|---|---|
| `REALISTIC_SENSOR` | **Nebel V2** (5.2) | App und Viewer, Standard |
| `LAB_G6_SENSOR` | publiziertes G6-Modell, unverändert (5.1) | Vergleich; im Viewer wählbar |

### 5.1 G6-Labormodell (Vettoretti 2019)

Quelle: Vettoretti et al. (2019), *Development of an error model for a factory-calibrated continuous glucose monitoring sensor with 10-day lifetime*, Sensors 19(23):5320, Tabelle 1, Mediane der zweistufigen Identifikation. https://www.mdpi.com/1424-8220/19/23/5320

Modell: `CGM(t) = a(t) · IG(t) + b0 + v(t)`, mit `a(t) = a0 + a1·t + a2·t²` und `v(k) = α1·v(k−1) + α2·v(k−2) + w(k)`.

| Parameter | Einheit | Bedeutung | Median | IQR | Status |
|---|---|---|---|---|---|
| `a0` | – | Verstärkung beim Setzen | 0.95 | 0.91–0.99 | Q |
| `a1` | 1/Tag | lineare Drift der Verstärkung | 0.0039 | 0.0010–0.0072 | Q ⚠ |
| `a2` | 1/Tag² | quadratische Drift | −0.000027 | −0.000063–0.000009 | Q ⚠ |
| `b0` | mg/dL | Versatz | 0.14 | −2.19–2.54 | Q |
| `α1` | – | AR(2), erster Koeffizient | 0.62 | 0.56–0.70 | Q |
| `α2` | – | AR(2), zweiter Koeffizient | 0.22 | 0.14–0.31 | Q |
| `σ` | mg/dL | Standardabweichung des weißen Rauschens | 3.16 | 2.54–3.97 | Q |
| Tragedauer | Tage | danach neuer Sensor | 10 | – | Q |
| `τ` (Referenz) | min | Verzögerung Blut → Gewebe | 3.8 | 2.39–5.37 | Q — stützt `tsub = 5` |

⚠ **Zeiteinheit von `t` erschlossen, nicht abgelesen.** Das Paper definiert `t` als Zeit seit Setzen. Nur „Tage" ergibt eine plausible Verstärkung: in Minuten läge `a` nach einem Tag bei 6, in Stunden nach zehn Tagen bei 0,33. Gegen das PDF zu prüfen.

Abgeleitete Größen: stationäre Streuung des Messrauschens 5,34 mg/dL, Lag-1-Autokorrelation 0,79.

**Korrektur 23.09.2026.** Hier stand vorher, dieses Rauschen sei „glatt und wandernd, nicht zappelig". Das war falsch gelesen. Die Autokorrelation hält den Fehler über längere Zeit auf einer Seite, aber von Wert zu Wert springt die Anzeige in ruhigen Nachtphasen um ±3,5 mg/dL, und 31 % aller Schritte sind 4 mg/dL oder größer (5.3). Das ist genau das Muster 90 → 92 → 93 → 89, das Sensorträger aus eigener Erfahrung als unrealistisch kennen: nach 93 kommt eher 92. Das Modell beschreibt den Fehler an punktuellen Referenzmessungen. Wie sich die Anzeige von einem 5-Minuten-Wert zum nächsten verhält, war nicht sein Gegenstand. Deshalb V2.

### 5.2 Nebel V2 (Anwendung)

Grundidee: Ein echter Sensor irrt **kohärent**. Er liegt über Stunden gleichmäßig daneben, von Wert zu Wert ändert sich wenig. Große Abweichungen sind selten und haben eine Ursache. V2 trennt den Fehler deshalb nach Zeitskala, statt ihn als ein Rauschen pro Wert zu würfeln:

`CGM(t) = a(t)·IG(t) + b0 + Drift(t) + Niveau(t)·Zittern(k) − Druck(t)`

| Baustein | Zeitskala | Wert | Status | Beleg |
|---|---|---|---|---|
| Kalibriercharakter `a0` | je Sensor fest | Median 0,97, Streuung 0,04, Grenzen 0,89–1,05 | N, abgeleitet aus Q | Vettoretti 2019 (Median 0,95, Streuung 0,059 = IQR / 1,349). Am 11.11.2026 enger gestellt, weil heutige Sensoren weniger streuen als der G6 von 2019: MARD gegen Blut 6,3 → 5,0 %, schlechtester Sensor 13,9 → 9,9 % |
| Kalibriercharakter `b0` | je Sensor fest | Median 0,14 mg/dL, Streuung 3,5 mg/dL | Q + N | dito |
| Verstärkungsdrift `a1`, `a2` | Tage | 0,0039 · −0,000027 | Q ⚠ | Vettoretti 2019, Zeiteinheit erschlossen (5.1) |
| Langsame Drift | Stunden | Streuung 3,5 mg/dL (bis 11.11.2026: 4), Stützstellen alle 180 min | N | Struktur folgt der Beobachtung „kohärenter Fehler"; Stärke Nebel-Kalibrierung |
| Zittern | 5–10 min | Streuung 1,2 mg/dL, AR(1) ρ = 0,5 | N, am Rand von Q | Camerlingo et al. 2023: Rauschvarianz in G6-Spuren 0,4–25 mg²/dL², also Streuung 0,6–5 mg/dL, Mittel zweier Beispielspuren 2,0 und 3,2 mg/dL |
| Erster Tag nach dem Setzen | Stunden | ×2,5, klingt mit τ = 8 h ab | N | Richtung: Hanson et al. 2024, Libre 3 MARD Tag 1 12,8 %, Tag 2 8,6 % |
| Bewegung | Minuten | Zuschlag 1,5 × `EEfast` | N | Richtung: Camerlingo 2023 nennt Aktivität als Rauschquelle, ohne sie zu beziffern |
| Druck auf den Sensor | 30–90 min | p = 0,25 je Nacht, 00–05 Uhr, 15–40 mg/dL Abfall | Häufigkeit aus Q abgeleitet, Dauer und Tiefe N | Mensh et al. 2013: Liegen auf dem Sensor erzeugt Fehlwerte > 25 mg/dL, meist als plötzlicher Abfall. Baysal et al. 2014: rund 3 % der nächtlichen Werte betroffen |
| Tragedauer | – | 10 Tage | Q | G6 |
| Sensoralter beim Start | – | 2–7 Tage | N — Designentscheidung | siehe unten |

**Belegt vs. gesetzt, ehrlich:** Die Struktur (fester Kalibriercharakter je Sensor, Drift über die Tragedauer, Rauschen, das bei Bewegung und nach dem Setzen steigt, nächtliche Druckabfälle) ist belegt. Die Stärken von Drift, Zittern, Erster-Tag-Faktor und Bewegungszuschlag sind Nebel-Kalibrierung. Das Zittern liegt bewusst am unteren Rand der belegten Spanne: Der ruhige Normalfall soll lesbar sein, und der Mittelwert aus Camerlingo 2023 stammt aus zwei Beispielspuren, nicht aus einer Population.

**Druck auf den Sensor, Herleitung der Häufigkeit:** 0,25 Nächte × 60 min mittlere Dauer ÷ 480 min Nacht = 3,1 % der Nachtwerte, passend zu Baysal 2014. Einschränkung: Baysal untersuchte Kinder von 3 bis 15 Jahren mit einer älteren Sensorgeneration. Die Zahl gibt die Größenordnung vor, keinen Punktwert.

**Designentscheidungen (Nutzervorgabe 23.09.2026):**

- **Der erste Tag bleibt ruhig.** Der Start der Simulation ist schon genug zu verarbeiten. Der Sensor sitzt beim Start bereits 2–7 Tage, der erste Wechsel fällt frühestens auf Tag 3.
- **Situative Ereignisse frühestens ab der zweiten Nacht**, zufällig. Druck auf den Sensor nur, wenn die Person schläft.
- **Einschätzungsleistung:** Der Druckabfall ist bewusst als plötzlicher Abfall modelliert, der wie eine echte Hypo aussehen kann. Die Nutzerin muss unterscheiden: echter Wechsel oder Messfehler? Im Live-Protokoll erscheint er nicht. Erst der Rückblick deckt ihn auf: als markierter Bereich in der Kurve, als Eintrag mit angezeigtem Wert gegen den echten Blutwert und mit der Reaktion der Nutzerin, falls sie darauf gegessen hat oder ein Tiefalarm kam.
- **Sensorwechsel** erscheint als Ereignis im Protokoll („Sensor gewechselt — die ersten Stunden rauscht er mehr"), weil man im echten Leben weiß, wann man ihn gesetzt hat.

**Umsetzung:** zählerbasiert wie der Rest der Beobachtungsschicht (`uniformAt`/`normalAt(seed, index)`), die Nachholintegration bleibt bitgleich. Drift als Catmull-Rom-Kurve durch Zufallsstützstellen, Zittern als AR(1) über eine abgeschnittene Impulsantwort. `engine/src/observation.ts`, Tests in `engine/tests/sensor-v2.test.ts`.

Quellen:

- Camerlingo N, Siviero I, Vettoretti M, Sparacino G, Del Favero S, Facchinetti A (2023). Bayesian denoising algorithm dealing with colored, non-stationary noise in continuous glucose monitoring timeseries. *Front Bioeng Biotechnol* 11:1280233. https://doi.org/10.3389/fbioe.2023.1280233
- Hanson K, Kipnes M, Tran H (2024). Comparison of point accuracy between two widely used continuous glucose monitoring systems. *J Diabetes Sci Technol*. https://doi.org/10.1177/19322968231225676
- Mensh BD, Wisniewski NA, Neil BM, Burnett DR (2013). Susceptibility of interstitial continuous glucose monitor performance to sleeping position. *J Diabetes Sci Technol* 7(4):863–870. https://doi.org/10.1177/193229681300700408
- Baysal N, Cameron F, Buckingham BA et al. (2014). A novel method to detect pressure-induced sensor attenuations (PISA) in an artificial pancreas. *J Diabetes Sci Technol* 8(6):1091–1096. https://doi.org/10.1177/1932296814553267

### 5.3 Kalibrierungsprüfung

`node scripts/cgm-calibration.cjs` — 20 Subjekte, je 3 Tage, drei Mahlzeiten mit Bolus nach KE-Faktor, täglich 45 min Belastung bei 55 % der Herzfrequenzreserve um 17 Uhr. MARD gegen die physiologische Glukose, nur im Messbereich 40–400 mg/dL (darunter zeigt ein echter Sensor LO). „Ruhig" heißt 02–05 Uhr ohne Druckereignisse, gemessen werden Schritte zwischen gerundeten Nachbarwerten.

| Variante | MARD | Spanne | < 70 | 70–180 | > 180 | Schritt ruhig | Sprünge ≥ 4 mg/dL |
|---|---|---|---|---|---|---|---|
| nur Verzögerung (5 min) | 0,7 % | 0,4–1,3 | – | – | – | ±0,4 | 0 % |
| G6-Labormodell | 5,3 % | 4,8–6,0 | 12,8 % | 5,2 % | 4,7 % | ±3,5 | 32 % |
| **Nebel V2** | **6,2 %** | 2,5–13,8 | 14,3 % | 6,2 % | 5,5 % | **±1,3** | **1 %** |

Gerechnet mit dem Nebel-Parametersatz (Abschnitt 7), Stand 26.09.2026. Mit den Quellwerten für `tmaxI` lagen die Zahlen fast gleich (V2 6,3 %, im Tief 13,3 %); die schnellere Insulinwirkung verschiebt sie nur am Rand.

Lesart:

- **V2 ist im Mittel so genau wie das G6-Modell, aber anders verteilt.** Von Wert zu Wert ruhig, dafür unterscheiden sich Sensoren deutlich voneinander (2,5 bis 13,8 %). Das entspricht der Erfahrung „meistens sehr präzise, ab und zu liegt ein Sensor daneben".
- **Im Tiefbereich ist der Sensor etwa doppelt so ungenau wie im Zielbereich** (14,3 % gegen 6,2 %): Verzögerung beim Abfall und ein absolut gleich großer Fehler auf einem kleinen Wert. Die Aussage der Startseite („am stärksten im Tiefen") bleibt gedeckt, in der Stärke „doppelt", nicht „viermal".
- **Beide MARD liegen unter klinischen Werten** (Hanson 2024: 8,9 % und 13,6 % für zwei aktuelle Systeme). Erwartbar: Klinische MARD misst gegen eine Laborreferenz mit eigenem Fehler; hier ist die Referenz die exakte Modellglukose. Die Parameter werden nicht auf eine Ziel-MARD getrimmt.

**Korrektur 23.09.2026 — die früheren Zahlen dieses Abschnitts waren falsch.** Hier stand für das G6-Modell eine MARD von 12,8 % (Spanne 4,9–17,7) und im Tiefbereich 21,9 %, „viermal so ungenau". Diese Zahlen stammten aus einem defekten Prüfszenario. `exerciseBlock()` setzte keinen Ruhepunkt vor den Block. Die Herzfrequenz ist eine linear interpolierte Spur, sie stieg deshalb zwischen den Blöcken aufeinanderfolgender Tage den ganzen Tag an (76 → 113 bpm). 14 von 20 Subjekten lagen 47–71 % der Zeit unter 70 mg/dL, viele am numerischen Boden von 18 mg/dL, wo jeder absolute Fehler relativ riesig wird. Behoben durch einen Ruheanker bei `start − 1`, abgesichert durch einen Regressionstest. Siehe Changelog, Nachtrag 6.

## 6. Offene Registry-Einträge (Nebel-Eigenleistung, noch zu belegen)

| Parameter | Bereich | Status | Zu klären |
|---|---|---|---|
| Filterzeitkonstante | Beobachtung | N | Im G6-Modell nicht vorgesehen, bleibt 0 |
| Drift, Zittern, Erster Tag, Bewegung (V2) | Beobachtung | N | Stärken gesetzt (5.2). Gegen echte Sensorspuren prüfen — reale Daten nur lokal und mit ausdrücklicher Zustimmung der Person |
| Druck auf den Sensor: Dauer, Tiefe | Beobachtung | N | Häufigkeit aus Baysal 2014 abgeleitet; Dauer 30–90 min und Tiefe 15–40 mg/dL noch ohne Beleg |
| Korrekturfaktor und KE-Faktor der App-Kacheln | Therapie | Q, aber ungeprüft | Stammen aus `demographic_info` des Datensatzes, nicht aus dem Modell. Prüfung 26.09. (1 U, 2 h nach 60 g ohne Bolus, größte Differenz zum Lauf ohne Korrektur): mit Quell-`tmaxI` Modell / Datensatz im Median 0,75, Spanne 0,27–1,41; mit `tmaxI` = 50 min im Median 0,93, Spanne 0,37–1,58. Patient 1 passt (33 gegen 28 mg/dL pro U), Patient 7 nicht (24 gegen 64). KE-Faktor noch nicht geprüft |
| Weitere Sensorereignisse | Beobachtung | offen | z. B. Störsubstanzen wie hochdosiertes Vitamin C (herstellerabhängig), frühestens an späteren Tagen |
| Abtastrate | Beobachtung | N | 5 min, Gerätekonvention |
| KH-Split schnell/langsam | Mahlzeit | N | Zuordnungsregel realer Mahlzeiten auf `uFastCarbs`/`uSlowCarbs` — braucht eine begründete Heuristik, keine Bauchzahl. Derzeit Voreinstellungen je Mahlzeitentyp (Abschnitt 8.3) |
| Fett- und Eiweiß-Voreinstellungen | Mahlzeit | N | g pro g KH je Mahlzeitentyp (Abschnitt 8.3) — grobe Richtwerte, gegen eine Nährwerttabelle prüfen |
| Bolusdauer | Pumpe | N | Modellierung als Impuls über 1 min |
| `drainPerMin` | Reserven | N | Grundverbrauch, vorläufig 1/600 pro min (voll → leer in ~10 h) |
| `exerciseDrainPerMin` | Reserven | N | Zusatzverbrauch bei voller Belastung, vorläufig 3/600 |
| `afterEffectDrainPerMin` | Reserven | N | Zusatzverbrauch aus dem Nacheffekt, vorläufig 1/600 |
| `refillPerMmolCarb` | Reserven | N | Auffüllung pro mmol KH, vorläufig 1/280 |
| Anzeigeschwellen Reserven | Reserven | N | 0.30 / 0.70 / 0.62 / 0.60 / 0.55 (Abendessen) sowie Heißhunger bei 0.28 — aus dem Prototyp übernommen |

Die Reserven-Parameter gehören zur Erlebnisschicht und dürfen nie als physiologische Werte ausgegeben werden. Sie sind bewusst grob und werden nach den ersten Testsitzungen nach Gefühl kalibriert — das ist bei einem Bedürfnismodell zulässig, bei einem physiologischen Parameter nicht.

Regel aus der V1-Spec, weiterhin bindend: Ein Parameter darf nicht gleichzeitig als Literaturwert und als empirisch optimierter Wert ausgegeben werden.

## 7. Nebel-Kalibrierung (`engine/src/calibration.ts`)

Wo ein Quellwert nachweislich nicht zur Wirklichkeit passt, wird er an genau einer Stelle korrigiert. Die Engine hat damit zwei Parametersätze:

| Parametersatz | Funktion | Wer nutzt ihn |
|---|---|---|
| Quelle | `withPopulationConstants(subject)` | Orakelabgleich, Tests der Gleichungen, Viewer auf Wunsch |
| **Nebel** | `nebelParameters(subject)` | App, Viewer (Standard), Kalibrierskripte |

| Parameter | Quelle | Nebel | Status | Beleg |
|---|---|---|---|---|
| `tsub` | 15 min | **5 min** | N, an Q kalibriert | ISPAD 5–10 min; Vettoretti 2019 τ = 3,8 min. Nur Beobachtungsschicht (W9) |
| `tmaxI` | 58–131 min | **70 min** für alle (seit 25.11.2026, vorher 50) | N, an Q kalibriert | Fachinformation Insulin aspart: Maximum 1–3 h, Wirkdauer 3–5 h. Clamp nach Heise et al. 2017 ([DOI](https://doi.org/10.1007/s40262-017-0514-8)): Wirkmaximum ~131 min, Nebel 139 (seit 07.12.2026 mit der neuen Verteilung der Insulinwirkung; vorher 110, mit 50 min: 91). Größter Wert, der Tiefpunkt ≤ 5 h, < 15 % Restwirkung nach 6 h und die Taplin-Gegenprobe hält. Changelog Nachtrag 9 und 49 |
| `kb1` | je Subjekt | **× 0,25**, bei 4 Subjekten 0,41–0,90 | N, an Studie kalibriert (seit 07.12.2026) | Hirsch et al. 2024 ([DOI](https://doi.org/10.2337/dc24-0838)), 37 g schnelle KH mit Bolus, Anstieg 105 ± 42 mg/dL (ohne AID 97 ± 44), Gipfel nach 81 ± 27 min. Quelle: im Mittel 47 mg/dL, weil `kb1/ka1` (Transport) im Datensatz 2,4-mal über dem Nennwert liegt und `kb2/ka2` (Verwertung) bei einem Achtel. Nebel: 100 ± 28, Gipfel 63 min. Wo eine der Schranken unten greift, wird der Faktor Richtung 1 halbiert (Patient 6: 0,57, 8: 0,90, 17: 0,44, 18: 0,41). Changelog Nachtrag 50 |
| `kb2`, `p5` | je Subjekt | `kb2` **× a₂**, `p5` **÷ a₂**, a₂ 1,3–9,1 | N, an Q kalibriert (seit 07.12.2026) | a₂ so gelöst, dass der Bolus, der die Testmahlzeit (37 g schnell, 4 g Fett, 10 g Eiweiß, Bolus 10 min vorher) nach 300 min ausgleicht, gleich bleibt. `p5` geteilt, damit die Bewegung über `x2` unverändert wirkt |
| `kb3` | je Subjekt | **× a₃**, a₃ 0,50–1,39 | N, an Q kalibriert (seit 07.12.2026) | a₃ so gelöst, dass die Basalrate, die 6 mmol/L hält, gleich bleibt. Schranken: Leberhemmung im Gleichgewicht ≥ halb so stark wie in der Quelle, Tiefpunkt nach 1 U spätestens nach 300 min (oder wie in der Quelle) |
| `exGlucoseRef` | – (Aufnahme fest) | **6 mmol/L**: Muskelaufnahme `p3`/`p4` × G/6 | N, Erweiterung (seit 17.11.2026) | Fick: Aufnahme = Durchblutung × Extraktion × Glukose. Yardley 2013 ([PMC3579339](https://pmc.ncbi.nlm.nih.gov/articles/PMC3579339)): 45 min bei 60 % VO2max, Basal halbiert, 166 → 105 mg/dL (−61); Kraft 151 → 122 (−29). Nebel aus 166: Median −66. In Ruhe ohne Wirkung. Changelog Nachtrag 44 |
| `exInsulinGain` | – (nur `p5`, rund 2 %) | **1,8**: Verwertung `x2·Q2` × (1 + 1,8 · Belastung) | N, Erweiterung (seit 17.11.2026) | Schiavon et al. 2021 ([DOI](https://doi.org/10.1152/ajpendo.00084.2021)), Tracer-Clamp, 60 min bei 65 % VO2max: bei T1D insulinabhängige Verwertung +81 bis +155 %, verzögert; Mitte +118 % bei 0,65. Belastung = `EElong` auf HRR normiert (gut 15 min Verzug), höchstens bis zur Schwelle, darüber mit `1 − EEhigh` abnehmend (Nebel-Annahme). Romeres et al. 2020 ([DOI](https://doi.org/10.2337/dc20-0611)): hohes Insulin blockiert den Anstieg der Leberabgabe, das trägt die Quelle schon über `x3`. Folge: mit Bolus an Bord senkt dieselbe Einheit im Median 1,5-mal so viel. Changelog Nachtrag 45 |
| `p3`, `p4` | je Subjekt | **× k je Körper** | N, an Q kalibriert (seit 17.11.2026) | Ziel: im Gleichgewicht bei 108 mg/dL fällt der Wert in 60 min bei 55 % HRR um 25 % + 22 % · (1 − e^(−eigen/0,35)), also 25–47 %, Median gut ein Drittel (Nachtrag 44; zuvor 18–54 %). DirecNet 2005 (Tsalikian et al., [PMC2258153](https://pmc.ncbi.nlm.nih.gov/articles/PMC2258153)): 75 min, 82 % fallen um ≥ 25 %, 22 % auf ≤ 60 mg/dL; der Median 40 % ist Nebel-Annahme. Gegenprobe T1DEXI 2023: aerob −18 ± 39 mg/dL in ~30 min (Nebel 30 min: Median −33 aus 108, nüchtern und ohne Anpassung). Reihenfolge der Körper bleibt; `p5`, `p2` und die Schwelle fasst diese Kalibrierung nicht an. Changelog Nachtrag 43 |
| `p2` | 8,23 | **12,345** (× 1,5) | N, an Studie kalibriert (seit 07.12.2026) | Leberantwort oberhalb der Schwelle (`EEhigh`). Sigal et al. 1994 ([DOI](https://doi.org/10.1210/jcem.79.4.7962273)), T1D, Insulin konstant i.v., 12,8 min bei 89–98 % VO2max: Spitze nach 6 min Erholung +27 mg/dL aus 5,4 mmol/L, +22 aus 8,6, nach 120 min noch erhöht. Nebel mit Pulskinetik, 13 min bei 93 % HRR, Basal konstant: Quelle Median +15 und 0, Nebel +35 und +15, nach 120 min +23 und +15. Unterhalb der Schwelle wirkungslos, moderate Kalibrierung unberührt. Offen: Mitchell et al. 1988 ([DOI](https://doi.org/10.2337/diacare.11.4.311)), 80 % VO2max, +41 mg/dL über 2 h; 80 % liegt bei den meisten Sätzen noch unter `VT_HRR` (Median 0,79), Nebel dort ±0. Changelog Nachtrag 51 |

Abgesichert durch `tests/calibration.test.ts`: Die Kalibrierung verändert das Basalgleichgewicht nicht, legt die Wirkung von 1 U in die Grenzen der Fachinformation, und die Gegenprobe mit Quellwerten liegt außerhalb. Für die Insulinwirkung je Person: Anstieg nach Hirsch im Mittel 85–115 mg/dL (Quelle unter 55), Gipfel im Median 54–108 min, Basalrate und ausgleichender Bolus unverändert, Schranken halten, nur `kb1`, `kb2`, `kb3`, `p5` geändert. Die Anpassung rechnet zur Laufzeit, gut 40 ms je Subjekt. Für die Bewegung: alle 20 in 25–47 %, Median 30–40 %, aus 166 mg/dL Median 55–85 mg/dL in 45 min, harte Belastung nach Sigal im Median +20 bis +45 (aus 8,6 mmol/L +8 bis +35, mit dem Quellwert unter +20), Reihenfolge erhalten, unterhalb der Schwelle mehr Intensität = mehr Abfall, nur `p3`/`p4` geändert.


## 8. Fett und Eiweiß (`engine/src/nutrition.ts`, seit 26.09.2026)

Drei Wirkungen als Eingänge, kein neuer Zustand. Herleitung, Studien und Grenzen: `11_Fett_und_Eiweiss.md`. Ohne Fett, Eiweiß und Essdauer ist die Engine exakt die Quelle.

### 8.1 Parameter

| Parameter | Wert | Einheit | Status | Beleg |
|---|---|---|---|---|
| `fatGastricDelayMinPerG` | 1,0 | min/g | N | Richtung: Smart 2013, Lupoli 2019, Faggionato 2026. Größe angenommen, Lodefalk 2008 ungelesen |
| `fatGastricDelayMaxMin` | 120 | min | N | Obergrenze, Annahme |
| `fatResistancePerG` | 0,0165 (seit 07.12.2026; 25.11. 0,018, davor 0,020) | 1/g | N, an Q kalibriert | Wolpert 2013: Insulinfaktor 1,42 für +50 g Fett, im Mittel der 20 Subjekte getroffen (1,42) |
| `fatResistanceThresholdG` | 20 | g pro Mahlzeit | N | Bezugspunkt „gewöhnliches Essen“, keine Physiologie (O'Connell 2021 findet keine Schwelle). Begründung und Nachrechnung in Doc 11 |
| `fatResistanceTauMin` | 110 | min | N | Gipfel 3τ = 5,5 h: Wolpert (Mehrbedarf 5–10 h), O'Connell (4–8 h) |
| `proteinGlucoseYield` | 0,114 (seit 07.12.2026, vorher 0,19) | g Glukose / g Eiweiß | N, an Q kalibriert | Paterson 2016, kleinste Quadrate auf vier Punkte, alle in den 95-%-KI. Mit der neuen Insulinwirkung (Abschnitt 7) hebt dieselbe Glukose mehr |
| `proteinTauMin` | 90 | min | N | Erlang-3, Gipfel der Rate 3 h. Von den Daten nicht bestimmt; nach Reviews 3–5 h (Paterson 2015, Margaritis 2025) |
| Essdauer `durationMin` | Eingabe | min | – | Gleichverteilte Lieferung; ohne Angabe 1 min wie bisher |

### 8.2 Gleichungen

```
Magen:     τ_M = min(120, 1,0 · Fett)          Lieferung = Faltung Gleichverteilung(Essdauer) * Exp(τ_M)
Fett:      R = Σ 0,0165 · max(0, Fett − 20) · (s/330)³ · e^(3 − s/110)
           siFactor = 1 / (1 + R)              wirkt auf kb1, kb2, kb3
Eiweiß:    uProteinGlucose = Σ 0,114 · Eiweiß/0,180156 · d/dt Erlang₃(s; 90)   [mmol/min] → dQ1/dt
```

### 8.3 Voreinstellungen der App (g pro g Kohlenhydrate)

| Typ | Anteil langsam | Fett | Eiweiß | Schätzfehler (cv) |
|---|---|---|---|---|
| schnell | 0 | 0 | 0 | 0,15 |
| gemischt | 0,65 | 0,25 | 0,3 | 0,25 |
| fettig | 0,65 | 0,45 | 0,4 | 0,36 |

„Fettig“ lief bis 26.09. als 100 % langsame Kohlenhydrate. Die Verzögerung kommt jetzt aus dem Fett selbst.

### 8.4 Nachrechnung (Mittel der 20 Subjekte, mmol/L, Stand 07.12.2026)

| Studie | Studie | Nebel | Rolle |
|---|---|---|---|
| Wolpert 2013, Insulinfaktor +50 g Fett | 1,42 | 1,42 | Kalibrierung |
| Paterson 2016, 75 g / 100 g Eiweiß, 240–300 min | 0,93–2,36 / 1,04–2,41 | 1,27 / 1,69 | Kalibrierung |
| Smart 2013 (Kinder), +35 g Fett / +40 g Eiweiß / beides, 5 h | 2,3 / 2,4 / 5,4 | 2,08 / 0,63 / 2,72 | Gegenprobe, Nebel darunter |
| O'Connell 2021 (Kinder, reines Fett), 26 g / 51 g, ab 330 min | 0,70 / 1,40 | 1,03 / 4,40 | Gegenprobe, Nebel darüber |

Abgesichert durch `tests/nutrition.test.ts` (Neutralität, Mengenerhalt, Zeitverlauf, Kalibrierung gegen Paterson und Wolpert, Richtung gegen Smart und O'Connell) und `scripts/check-adapter.cjs` (Adapter, Vorhersage, KH aktiv).

## 9. Lange Nachwirkung der Bewegung (`engine/src/afterEffect.ts`, seit 09.11.2026)

Die Quelle führt die Nachwirkung über `EElong` mit `p7 = 0,1/min`, also 10 min Abklingzeit. Gemessen hält die erhöhte Insulinwirkung viele Stunden an. Nebel ergänzt den langen Teil als Eingang auf `siFactor`, ohne neuen Zustand und ohne `p7` zu ändern, weil `p3`–`p5` den Abfall während der Belastung tragen. Begründung: Changelog Nachtrag 19.

### 9.1 Parameter

| Parameter | Wert | Einheit | Status | Beleg |
|---|---|---|---|---|
| `tauMin` | 600 | min | N, aus Q übernommen | Dalla Man, Breton, Cobelli 2009, Tabelle 1: `T_ex` = 600 min; Breton 2008: Unterschied nach 20 h signifikant, nach 24 h fraglich |
| `gainPerLoadMin` | 0,0041 | 1/min | N, an Q kalibriert | DirecNet 2005: Nachtmittel 22–6 Uhr nach Nachmittagstraining −23 mg/dL; Nebel −23 (mit behandeltem Tief, alle 20). Gegenprobe Taplin 2010. Zwischenzeitlich 0,005 (Nachtrag 43), seit Nachtrag 45 0,0045, seit 07.12.2026 0,0041 (Nachtrag 50) |

### 9.2 Gleichungen

```
L(t)      = ∫ HRR(s) · e^(−(t−s)/600) ds       HRR aus der Herzfrequenzspur, stückweise linear, exakt integriert
siFactor  = siFactor_Fett · (1 + 0,0041 · L)     wirkt auf kb1, kb2, kb3; ausgewertet am Anfang des Rechenschritts
```

60 min bei 55 % der Herzfrequenzreserve ergeben `L ≈ 31` und 13 % mehr Insulinwirkung. Nach 10 h ist davon gut ein Drittel übrig, nach 24 h knapp ein Zehntel.

### 9.3 Nachrechnung

Szenario: Gleichgewicht, 60 min bei 55 % um 16 Uhr, 60 g mit Bolus um 19 Uhr, Nachtmittel 22–6 Uhr. Seit 17.11.2026 alle 20 Subjekte; ein Tief zwischen 16 und 22 Uhr wird wie in DirecNet behandelt (unter 70 mg/dL 15 g schnelle KH, höchstens alle 15 min; 13 von 20 brauchen das). Vorher zählten nur die 10, die nicht unter 70 fielen; nach der Bewegungskalibrierung wären das 4.

| Größe (Median) | Studie | Quelle allein | Nebel | Rolle |
|---|---|---|---|---|
| Nacht nach Training gegen ohne | −23 (DirecNet 2005) | −1 (Stand 09.11., 10 Subjekte) | −23 | Kalibrierung |
| 20 % weniger Basal 21–3 Uhr hebt die Nacht | gleicht aus (Taplin 2010) | +29 (Stand 09.11.) | +21 (Verhältnis 1,07; seit 07.12.2026, mit `tmaxI` 70 ab 25.11. +15 / 1,35, vorher +19 / 1,1) | Gegenprobe |

Einschränkungen: Beide Studien messen Kinder und Jugendliche, die 20 Subjekte sind Erwachsene. Linear in Dauer × Intensität, keine Sättigung. Abgesichert durch `tests/afterEffect.test.ts` und `scripts/check-adapter.cjs`.

Quellen: Tsalikian et al. 2005, DirecNet, [DOI](https://doi.org/10.1016/j.jpeds.2005.04.065) · Taplin et al. 2010, [DOI](https://doi.org/10.1016/j.jpeds.2010.06.004) · Dalla Man, Breton, Cobelli 2009, [DOI](https://doi.org/10.1177/193229680900300107) · Breton 2008, [DOI](https://doi.org/10.1177/193229680800200127)

## 10. Achterbahn und Körpergefühl (`app/adapter.js`, `app/template.html`, seit 13.11.2026)

Nur im Modus „Ganzer Alltag“ (`eng.variability`). Die Tagesmuster und die schwere Unterzuckerung (10.1) gelten seit 07.12.2026 in beiden Modi.

| Größe | Wert | Herkunft |
|---|---|---|
| `SI_SD` | 0,15 (log-normal, Mittel 1, begrenzt 0,5–2; bis 07.12.2026 0,25) | NEBEL-ANNAHME. Schwankung innerhalb des Tages, auf der Tag-zu-Tag-Schwankung `DAY_SD` (10.1); zusammen rund 0,21. Mit 0,25 allein: fehlerfreie Boli (3 × 60 g, 20 Subjekte × 3 Seeds) Zeit im Ziel 93 → 65 % |
| `SI_KNOT` | 240 min | NEBEL-ANNAHME. Laut Visentin 2016 und Hinshaw 2013 kein festes Tagesmuster, je Person verschieden |
| `OCC_PER_DAY` | 0,10 | NEBEL-ANNAHME, deutlich häufiger als in echt (Kanapka 2022: etwa viermal im Jahr; Hughes 2023: 41 % mindestens einmal im Monat), damit es in einem gespielten Tag vorkommt |
| `OCC_LEFT` | 0,1 | NEBEL-ANNAHME: Katheter geknickt, ein Zehntel kommt an |
| Wechsel | Sensor 2 h am Stück über 250, sonst nach 12 h | Kriterium nach Kanapka 2022 (im Mittel 5,1 h über 250 bis zum Wechsel) |
| Symptome | Blut < 70 „zittrig, schwitzig“, < 55 „zittrig, verwirrt“, > 250 „durstig, müde“, > 300 „Durst, Kopfweh“ | übliche Warnzeichen, folgen dem Blut, nicht dem Sensor. Wahrnehmungsstörung nicht abgebildet |
| Unterzucker-Nachricht | Blut < 62 oder Sensor < 70 einmal, Blut < 55 ein zweites Mal; neu erst über 80 | NEBEL-ANNAHME. Seit 07.12.2026 kurze Nachricht unten, die Zeit läuft weiter, keine Pflicht zum Traubenzucker und keine Sitzsperre (vorher Fenster mit 15 g und 15 min Sitzen) |

### 10.1 Tagesmuster und schwere Unterzuckerung (beide Modi, seit 07.12.2026)

| Größe | Wert | Herkunft |
|---|---|---|
| Dawn | 70 % der Personen (14 von 20), Bedarf +19 bis +58 % je Person, 3:00–10:20 als Sinusbogen, Spitze 6:40; Basal gleicht nicht aus | Häufigkeit 52 % (Pumpe, Ostrovski 2019) bis 89 % (Perriello et al. 1991, [DOI](https://doi.org/10.1007/BF00404020)), Spitze 6:40, Bedarf +19 % bzw. +58 %, von Nacht zu Nacht stabil. Form NEBEL-ANNAHME. Wirkung nüchtern 3 → 8 Uhr im Median +51 mg/dL (19–100); Campbell et al. 1985 ([DOI](https://doi.org/10.1056/NEJM198506063122302)): konstantes Insulin, 98 → 225 mg/dL bis 8 Uhr |
| `DAY_SD` | 0,15 je Tag (log-normal, Mittel 1) | Ruan 2017: 38–79 %. Bewusst darunter, weil das Modell ohne Gegenregulation stärker reagiert: 0,20 hob den CV gewissenhaft auf 43 %, 0,15 auf 41 % (echt 36) |
| Schätzrichtung | gegessen = geschätzt × Zufall × (1,08 + 0,001·g), nicht bei „schnell“ und bis 20 g | 63 % der Mahlzeiten unterschätzt, Fehler wächst mit der Menge (Recherche, Padova-Fehlermodell). Form NEBEL-ANNAHME |
| Bewusstlos | Blut 15 min unter 40 mg/dL, wach oder im Schlaf; keine eigenen Eingaben, laufende Bewegung endet | Kognitive Ausfälle ab etwa 49 (Mitrakou et al. 1991, [DOI](https://doi.org/10.1152/ajpendo.1991.260.1.E67)); Koma meist erst ≤ 36 (Halawa et al. 2014, Seizure). Schwelle NEBEL-ANNAHME |
| Hilfe | nach 15 min Glukagon: 20 g Glukose direkt ins Blut, Gamma-Form, Spitze nach 15 min; reicht es nach 30 min nicht, 20 g in die Vene (Spitze 2 min) | Rickels et al. 2016 ([DOI](https://doi.org/10.2337/dc15-1498)): aus ~48 mg/dL im Mittel 13 min bis 70 oder +20. Nebel-Nachbau (kleinste Dosis bis 48 bzw. 1,5-fach): 12–14 min, 20/20 bzw. 19/20. Nebel kennt kein Glukagon, die Glukose ersetzt die Leberabgabe (NEBEL-ANNAHME) |
| Notaufnahme | wach ab Blut 70, dann 120 min; dort bei Blut < 70 erneut 20 g i.v.; geplante Bewegung fällt aus | NEBEL-ANNAHME. Zählt als Notfall im Rückblick |

Quellen: Ruan et al. 2017, [DOI](https://doi.org/10.1109/TBME.2016.2590498) · Visentin et al. 2016, [DOI](https://doi.org/10.1109/TBME.2016.2535241) · Hinshaw et al. 2013, [DOI](https://doi.org/10.2337/db12-1759) · Kanapka et al. 2022, [DOI](https://doi.org/10.1089/dia.2021.0548) · Hughes et al. 2023, [DOI](https://doi.org/10.1089/dia.2023.0005)

## 11. Herzfrequenz-Kinetik (`engine/src/heartRateKinetics.ts`, seit 18.11.2026)

Bis 17.11.2026 setzte die App eine Einheit als Rechteck in die Herzfrequenzspur: sofort auf das Ziel, am Ende sofort zurück auf Ruhe. Seit 18.11.2026 rechnet eine Kinetik den Verlauf. Die Intensität bleibt ein Herzfrequenzziel (Anteil der Reserve im Gleichgewicht). Die Engine-Gleichungen sind unverändert; der Orakelabgleich bleibt unberührt. Der Pulsgurt umgeht die Kinetik, dort gilt der gemessene Puls.

Quelle: Svendby SR (2016), *Mathematical Modelling of Heart Rate During Cycling Exercise*, Masterarbeit, Universität Oslo, [hdl 10852/52702](http://hdl.handle.net/10852/52702), Kapitel 10 (Gl. 10.4–10.20, Tabelle 10.1). Rashid et al. 2019 ([DOI](https://doi.org/10.1016/j.compchemeng.2019.106565)), Abschnitt 5.3.2, nennen sie als Herzfrequenzmodell ihres Simulators, aus dem py-mgipsim hervorging. Umgesetzt aus der Arbeit, nicht aus dem GPL-Code.

### 11.1 Gleichungen

Drei Anteile der Reserve: `νL` schnell (Sauerstoffbedarf der Muskeln), `νG` langsamer (Laktatabbau, oberhalb der Schwelle ohne Gleichgewicht), `νM` sehr langsam (Wärme, Stoffwechsel). `p` = Leistung als Anteil der maximalen aeroben Leistung.

```
νLmax' = νLmax − νM/2         νGmax' = νGmax − νM/2         νMmax konstant
DL(p)  = νLmax' · 2 · (1/(1 + e^(−p/αL)) − 0,5)
dνL/dt = (DL(p) − νL) / τL
dG/dt  = p0 + (e^(p/pT) − 1)/τp − (r0 + 1 − e^(−p/pT)) · (1 − e^(−G/α)) / τr
dM/dt  = (β·p − M) / τM
νG     = νGmax' · (1 − e^(−(G − G0)/αG))
νM     = νMmax / (1 + e^(−(M − M0)/αM))
τr = r0·(1 − e^(−G0/α)) / p0          τp = (e − 1) / ((r0 + 1 − e^(−1))(1 − e^(−GT/α))/τr − p0)
HRR    = νL + νG + νM − νM(0)
```

### 11.2 Parameter

| Parameter | Wert | Status | Beleg |
|---|---|---|---|
| `α`, `αL`, `αG`, `αM` | 0,3 · 0,2 · 0,82 · 0,12 | Q | Tabelle 10.1 |
| `β` | 2 | Q | Tabelle 10.1 („Annahme“ in der Arbeit) |
| `p0` | 0,15 /min (0,0025 /s) | Q | Tabelle 10.1, umgerechnet |
| `r0`, `G0`, `M0`, `GT` | 0,17 · 0,25 · 0,6 · 1 | Q | Tabelle 10.1, Kap. 10.6 |
| `τM` | 25 min (1500 s) | Q | Tabelle 10.1 („Annahme“ in der Arbeit) |
| `νLmax`, `νGmax`, `νMmax` | 0,5 · 0,5 · 0,1 | Q | Kap. 10.2 |
| `τr`, `τp` | 0,64 min · 1,6 min bei pT = 0,8 | Q, abgeleitet | Gl. 10.17/10.18; die Arbeit nennt 38,5 s und 97,1 s |
| `τL` | 0,5 min (30 s) für alle | N, aus Q übernommen | typischer Wert, Kap. 11.1; die Arbeit fittet ihn je Person |
| `pT` | `VT_HRR` des Körpers | N | Unterhalb der Schwelle ist die Herzfrequenz in der Arbeit linear in der Leistung, Leistungs- und Reserveanteil fallen zusammen. Die Arbeit fittet `pT` je Person |
| Ruheabzug `νM(0)` | 0,07 % der Reserve | N | damit Ruhe exakt `HRrest` bleibt |
| Intensität → Leistung | Umkehr des Gleichgewichts; oberhalb der Schwelle `pT + (f − HRR(pT))` | N | die App spricht in Herzfrequenzzielen |

### 11.3 Verhalten und Folgen

Beispiel `HRrest` 60, `HRmax` 190, `VT_HRR` 0,786, 60 min bei 55 % (Ziel 131 bpm): nach 1 min 115, nach 5 min 125, am Ende 131; 1 min danach 85, nach 10 min 68, nach 30 min Ruhe. 20 min bei 90 %: driftet bis 186 bpm, 5 min danach 126, nach 20 min 92.

Glukose, alle 20 Subjekte aus 108 mg/dL, 60 min: unterhalb der Schwelle senkt die Kinetik im Median wie das Rechteck (55 %: −36,5 statt −36,9; 30 %: −25,6 statt −26,9; je Subjekt 94–100 %). Die Kalibrierung von `p3`/`p4` (Abschnitt 7) und der Nachwirkung (Abschnitt 9), beide am Rechteck gerechnet, bleibt deshalb gültig. Oberhalb der Schwelle steigt der Puls weiter, `EEhigh` wächst, die Leber gibt mehr ab: 60 min bei 85 % heben den Wert jetzt im Median um 12 mg/dL, statt ihn um 12 zu senken. Das Antwortprofil (Abschnitt 4, Spalte „Hart“) rechnet seit 18.11.2026 mit der Kinetik: Median +14 statt +17.

Einschränkungen: Die Arbeit misst Radfahren bei wenigen gesunden Erwachsenen; Gehen, Laufen und Krafttraining sind nicht belegt. `β` und `τM` nennt sie selbst Annahmen. Abgesichert durch `tests/heartRateKinetics.test.ts` und `scripts/check-adapter.cjs`.
