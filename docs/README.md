# Nebel — Dokumentation

## Lesereihenfolge

1. `00_Widerspruchspruefung_und_Changelog.md` — was in der alten Dokumentation widersprüchlich war, wie es korrigiert wurde, was neu dazugekommen ist
2. `05_Zielgruppe_und_Lernziele.md` — für wen Nebel gebaut wird und was daraus für die Engine folgt
3. `06_Echtzeit_Modus.md` — Betrieb über einen echten Tag und was daraus für die Engine folgt
4. `07_Paediatrie_Rechercheergebnis.md` — warum V1 keine Kinderwerte enthält
5. `08_Beduerfnisse_und_Hunger.md` — warum Hunger simuliert wird und warum er nicht in die Engine gehört
6. `09_Personen.md` — die zehn wählbaren Personen: was echt ist, was erfunden, warum kein eigenes Profil
7. `10_Engine_Spec_V2_ExtHovorka.md` — die gültige technische Spezifikation der Engine
8. `11_Fett_und_Eiweiss.md` — Fett und Eiweiß: Recherche, Umsetzung in der Engine, Kalibrierung an Studien, Grenzen
8b. `12_Tagesmodi.md` — ganztägige Zustände (Schwangerschaft, Zyklus, kurze Nacht, Hitze, Alkohol): Quellen, Werte, Annahmen, Prüfung
8c. `13_Daily_Dose.md` — Daily Dose of T1D, die tägliche Herausforderung: Regeln, Bewertung, Speicher, Oberfläche
9. `20_Parameter_Registry.md` — alle 35 Modellparameter mit Einheiten, Werten, Ranges und Kalibrierstatus, dazu Sensormodell, Nebel-Kalibrierung und Fett/Eiweiß
10. `30_Rechtliche_Einordnung.md` — Medizinprodukterecht, Produkthaftung, GPL-Abgrenzung, Bedingungen für eine Veröffentlichung und wie die App veröffentlicht wird (Abschnitt 7)
11. `40_Entstehung_ausfuehrlich.md` — Entstehung, Entscheidungen, Modell, Kalibrierung, Sensor, Recht und alle Quellen in einem Text. Steht auch in der App (`entstehung.html`), englisch als `40_Entstehung_ausfuehrlich.en.md`
12. `41_Entstehung_kompakt.md` — die Kurzfassung ohne Formeln, aufklappbar auf der Startseite der App, englisch als `41_Entstehung_kompakt.en.md`

## Status der Altdokumente

Die drei `.docx` im Projektwurzelverzeichnis bleiben unverändert als historischer Stand vom 14.09.2026 liegen:

| Datei | Status |
|---|---|
| `Nebel_Scientific_Engine_Foundation (1).docx` | **Teilweise gültig.** Evidenzhierarchie, Literaturregister und Parametergovernance gelten weiter. §14 (Modellempfehlung) und §5 (Zustandsminimum) sind überholt. |
| `Nebel_Equation_and_Parameter_Specification_V1_v2.docx` | **Ersetzt** durch `10_Engine_Spec_V2_ExtHovorka.md`. Die Gleichungen darin mischen drei Modellfamilien und dürfen nicht implementiert werden. |
| `Nebel_Engine_Content_Risk_Review_V1.docx` | **Gültig.** Die 15 Scheitergründe und die Bewertungslogik bleiben in Kraft. Der Status der Research-Liste ist in `00_...` aktualisiert. |

`index.html` ist ausschließlich UX- und Interaktionsprototyp. Keine Formel, kein Koeffizient und keine Zeitkonstante daraus ist physiologische Grundlage.

## Entscheidungen auf einen Blick

| Frage | Entscheidung | Datum |
|---|---|---|
| Primäre Zielgruppe | Angehörige und Freunde von Menschen mit Typ-1-Diabetes; Schulsport/Lehramt später | 22.09.2026 |
| Engine-Kern | ExtHovorka (Rashid et al. 2019, AG Cinar), 16 Zustände, herzfrequenzgetrieben | 15.09.2026 |
| Therapieform | Pumpentherapie CSII, Open Loop; seit 13.11.2026 wahlweise Pen (MDI) und an der Pumpe Basal-IQ (Abschalten bei drohendem Tief) | 09/2026 |
| Architektur | Separates TypeScript-Modul mit Testsuite, headless lauffähig | 22.09.2026 |
| Referenzimplementierung | py-mgipsim nur als numerisches Vergleichsorakel, kein Codeport (GPL-3.0) | 22.09.2026 |
| Einheiten | Intern SI (mmol/L, mmol, mU), Umrechnung nur an der UI-Grenze | 22.09.2026 |
| Circadianität | Nicht in V1. Seit 07.12.2026 Dawn als Eigenschaft der Person (Nachtrag 51) | 22.09.2026, geändert 07.12.2026 |
| Echtzeit-Modus | Kernfeature, trägt das Hauptlernziel; Sandbox läuft auf einer Kopie | 22.09.2026 |
| Pädiatrie | Nicht in V1 — kein einsetzbarer Parametersatz vorhanden | 22.09.2026 |
| Hunger | Bedürfnis in der Erlebnisschicht, kein 17. Zustand. Leberglykogen ist V2-Kandidat | 22.09.2026 |
| Personen | Zehn erfundene Figuren auf zehn veröffentlichten Körpern, wählbar auf der Startseite; Standard Lena (Subjekt 10) | 26.09.2026 |
| Eigenes Profil | Keine Werteingabe (Zweckbestimmung, DSGVO). Später Ähnlichkeits-Fragen ohne Zahlen | 26.09.2026 |
| Nebel-Kalibrierung | `tsub` 5 min, `tmaxI` 50 min (seit 25.11.2026 70 min), Insulinwirkung je Person und `p2` × 1,5 (seit 07.12.2026), zentral in `engine/src/calibration.ts` | 26.09.2026 |
| Fett und Eiweiß | In der Engine, ohne neuen Zustand: Magenverzögerung, Fett-Insulinresistenz ab 20 g pro Mahlzeit, späte Glukose aus Eiweiß. Kalibriert an Wolpert 2013 und Paterson 2016 | 26.09.2026 |
| Trendpfeil | Sieben feste Stufen wie Dexcom G6, mit Schrägpfeilen; dahinter die Differenz zum vorigen Wert | 26.09.2026 |
| Veröffentlichung | Repository öffentlich, App auf GitHub Pages über eine Action. Zehn Parametersätze als eigene GPL-Datei, Schriften lokal, Impressum aus Repository-Variablen | 12.10.2026 |
| Tagesplan (W13) | Mahlzeiten aus dem Bedürfnis, Bewegung aus dem Tagesplan: Training angekündigt und absagbar, Alltagsbewegung unangekündigt | 24.09.2026, bestätigt 09.11.2026 |
| Hinweisfenster | Vor der ersten Nutzung: nur Lernsystem, kein Medizinprodukt, keine Insulindosierung. Ohne Bestätigung bleibt die App gesperrt (Bitte der py-mgipsim-Autoren) | 28.10.2026 |
| Englische Fassung | App zusätzlich unter `/en/`. Quelle bleibt deutsch, Texte in `engine/scripts/i18n-en.mjs`, verbindlich ist die deutsche Rechtsseite | 28.10.2026 |
| Startseite | Kein Hero-Text, keine Kachel „Deine Therapiewerte“. KE-Faktor und Korrektur nur auf der Personenkarte | 28.10.2026 |
| Reserven | Essen füllt die Reserven mit der tatsächlich gegessenen Menge. „Heißhunger“ nur als Hinweis, kein Multiplikator | 09.11.2026 |
| Bewegungsgrenzen | Warnung und Verschiebung lesen dieselben Grenzen: unter 80 und über 280 mg/dL | 09.11.2026 |
| Lange Nachwirkung der Bewegung | Eingang `engine/src/afterEffect.ts` ohne neuen Zustand, `p7` bleibt Quelle. Abklingzeit 600 min, Stärke an DirecNet 2005 kalibriert | 09.11.2026 |
| Wischgeste | Ein Zug endet nur beim Verlust am Pager selbst, Schwung aus einem 170-ms-Fenster wie bei Embla, keine Sperre der Randgeste | 10.11.2026 |
| Texte zur Entstehung | Kurzfassung aufklappbar auf der Startseite, ausführliche Fassung als eigene Seite, deutsch und englisch. Quelle sind `docs/40` und `docs/41`, der Bau setzt das Markdown um | 10.11.2026 |
| Hell/Dunkel | Wahl gespeichert (`nebel.theme`) und auf allen Seiten beider Sprachen gültig, Standard hell. Statusleiste folgt über `theme-color` | 11.11.2026 |
| Blutzuckeranzeige | Zahl mittig, Pfeil und Differenz rechts daneben. Keine Puls- oder Skalierungsanimation an der Zahl | 11.11.2026 |
| Trainingsarten | Belastungsmuster statt gleichmäßiger Linie: Intervalle, Kraft und Mannschaftssport wechseln hart und locker und senken etwa halb so stark wie ein Dauerlauf (Guelfi 2005, Yardley 2013) | 11.11.2026 |
| Bewegung in der Analyse | Eigene Linie mit Vorzeichen in der Wirkungskarte, Nachwirkung zählt zur Bewegung | 11.11.2026 |
| Sensorstreuung | `a0` 0,97 ± 0,04 (0,89–1,05), Drift 3,5 mg/dL; MARD 5,0 % statt 6,3 % | 11.11.2026 |
| Reserven beim Aufwachen | Start um 7 Uhr mit 55 % statt 100 % („hungrig aufgewacht“) | 11.11.2026 |
| Content-Security-Policy | Jede Seite trägt eine CSP als `<meta>`; Inline-Skripte nur mit Hash, den der Bau rechnet. Nichts außer der eigenen Herkunft | 11.11.2026 |
| Blätter als Dialoge | Geschlossene Blätter sind unsichtbar und nicht fokussierbar; offen ruht die Seite dahinter, der Fokus kehrt zum Knopf zurück | 11.11.2026 |
| Zeichnen nach Bedarf | Die Verlaufskurve wird nur gezeichnet, wenn sich ein Pixel ändert; Avatare ruhen unter einer aufgelegten Ebene | 11.11.2026 |
| Rechtsgrundlage Impressum | § 18 Abs. 1 MStV, vorsorglich § 5 DDG; Datenschutz- und Änderungsdatum fest statt Baudatum (Rechtscheck, Doc 31) | 12.11.2026 |
| iPhone-App | Eigenständige App im selben Repo (`mobile/`), Website bleibt unverändert; Plan in Doc 50 | 12.11.2026 |
| Echter Puls | Einzige erlaubte echte Eingabe: Puls, nur in der App, steuert nur die Bewegung der simulierten Person, bleibt auf dem Gerät. Glukose, Insulin, Bolus weiter verboten | 12.11.2026 |
| Einheit | Wählbar mg/dL oder mmol/L im neuen Einstellungsblatt; ohne Wahl mmol/L bei englischer Browsersprache aus GB, AU, NZ, CA, IE, ZA. Gerechnet wird weiter in mg/dL (Reddit-Feedback) | 13.11.2026 |
| Unterzucker im Alltag | Nur im ganzen Alltag. Bis 07.12.2026: Zeit hält an, ein Fenster lässt nur 15 g Traubenzucker zu, danach 15 min Sitzen. Seit 07.12.2026: nur eine kurze Nachricht unten, die man übersehen kann; die Zeit läuft weiter, was man tut, entscheidet man selbst (Nachtrag 51) | 13.11.2026, geändert 07.12.2026 |
| Alter der Personen | Bei den vier niedrigsten Maximalpulsen bis 10 Jahre älter (Streuung von 220 − Alter), höchstens 43. Älter geben die 20 Datensätze nicht her | 13.11.2026 |
| Bewegungsantwort | `p3`/`p4` je Körper kalibriert und Muskelaufnahme proportional zur Glukose: aus 166 mg/dL senken 45 min bei 60 % HRR im Median um 66 (Yardley 2013: −61 mit halbem Basal), aus 108 um 34; mit Bolus an Bord im Median das 1,5-Fache (Schiavon 2021); Nachwirkung 0,0045 (Registry 7 und 9) | 17.11.2026 |
| Gerät oder ganzer Alltag | Einstellung „Simulation“, Standard „Gerät“: nur Blutzucker, Sensor, Entscheidungen. „Ganzer Alltag“ schaltet Unterzucker-Situationen und Sprüche von außen zu. So bleibt der erste Eindruck ein ruhiges Gerät | 13.11.2026 |
| Sprüche von außen | Nur im ganzen Alltag. Echte Sätze aus Erfahrungsberichten (Forum diabetes.co.uk, asweetlife.org), ohne Kommentar und Pointe, je einer höchstens alle 90 simulierten Minuten, jeder nur einmal | 13.11.2026 |
| Körpergefühl | Im ganzen Alltag zeigen Hinweise wie „zittrig, schwitzig“ oder „durstig, müde“, was das **Blut** macht; das Unterzucker-Fenster kommt auch, wenn der Sensor noch nichts zeigt (Reddit-Feedback) | 13.11.2026 |
| Achterbahn | Im ganzen Alltag wandert die Insulinempfindlichkeit (sd 0,25, alle 4 h), und mit 10 % je Tag knickt der Katheter; gewechselt wird nach 2 h über 250. Registry Abschnitt 10 | 13.11.2026 |
| Unterzucker-Fenster | Höchstens dreimal je Unterzucker; erst wenn der Wert wieder über der Grenze war, zählt es neu | 13.11.2026 |
| Ideen für später | Person mit hohem Insulinbedarf (etwa 1 IE auf 5 g statt heute 14–24,5 g), damit sichtbar wird, dass 10 IE je Person etwas anderes bedeuten; Kohlenhydrate schätzen nach Mahlzeitenbild; MDI (inzwischen umgesetzt, siehe unten); Zyklus. Details docs/00, Nachtrag 29 | 13.11.2026 |
| Unterzucker macht langsam | Im ganzen Alltag reagieren Essen, Insulin, Bewegung und Schlafen bei Blut unter 70 erst nach 0,7 s, unter 55 nach 1,5 s. Bei Blut über 250 antwortet man gereizt auf Sprüche (Reddit-Feedback) | 13.11.2026 |
| Tagesplan und Einladungen | Im ganzen Alltag zeigt morgens eine Karte, was ansteht (Spontanes wie „Bus verpasst“ nicht). An 60 % der Tage kommt eine Einladung (Pizza, Kuchen, Sushi, Popcorn): Zeit hält an, „Mitessen“ oder „Lieber nicht“. Die Kohlenhydrate nennt niemand, im Protokoll steht nur der Name, erst der Rückblick zeigt die Menge | 13.11.2026 |
| Pen (MDI) als Therapie | In den Einstellungen „Insulin: Pumpe oder Pen“. Pen: Langzeitinsulin einmal am Tag, gleichmäßig über 24 h (Glargin laut Lepore 2000 spitzenlos, fast 24 h); keine Basalrate, kein verzögerter Bolus, kein Katheterknick. Wechsel beginnt neu. Anlass: Hinweis eines Moderators von r/diabetes_t1, dass kaum noch jemand Open-Loop-Pumpe nutzt. AID bewusst nicht (Regler echter Systeme nicht offen, automatische Korrekturen wären ein Bolusrechner) | 13.11.2026 |
| Basal-IQ als Option | An der Pumpe abschaltbar: Basal aus, wenn in 30 min unter 80 mg/dL vorhergesagt oder Sensor unter 70; weiter bei steigendem Wert oder Vorhersage ab 80, höchstens 2 h Pause in 2,5 h (FDA 510(k) K193483, PROLOG-Studie). Erste Stufe der Automatik, die nur weniger Insulin gibt, darum kein Bolusrechner. Control-IQ und andere AID weiter bewusst nicht | 13.11.2026 |
| Eigene Person statt Finn | Vier Fragen ohne Zahlen (Insulin, Essen, Sport, Körperbau, je drei Stufen) führen zum passendsten der neun Körper; Name und Aussehen frei, Werte bleiben die des Datensatzes. Finn (Subjekt 14) fällt weg, er lag Mira am nächsten. Gespeichert nur im Browser | 14.11.2026 |
| Daily Dose: Farben und Wischen | Kalender, Verteilung und Karten nach Zeit im Ziel gefärbt (< 50 rot, 50–70 gelb, ab 70 grün in drei Stufen, neues Token `--ok`). Letzte zehn Karten als wischbare Reihe; geöffnete Karte mit Wischen und Pfeilen durchblättern. Startseite ohne Erklärsatz unter dem Schalter. Daily-Dose-Leiste von der Startseite fest auf die Simulationsseite | 17.11.2026 |
| Startseite, Tagesplan, Daily-Dose-Block | Schalter Gerät/Ganzer Alltag zusätzlich auf der Startseite über der Personenwahl (beide gleich gehalten). Tagesplan in der Bewegungskarte unter den situativen Knöpfen, ohne spontane Bewegung. Daily Dose in den Einstellungen als eigener Block mit Fortschritt, Kalender und den letzten fünf Karten | 17.11.2026 |
| David entfällt, alle Mitteilungen wegwischbar | Auf Nojos Wunsch eine Figur weniger (gewählt: David); in der Daily Dose übernimmt Tim seinen Platz, damit die anderen Tage bleiben. Toast, Bemerkungen, Einladung (= „Lieber nicht“), Nachtalarm (= „Weiterschlafen“) und Daily-Dose-Angebot lassen sich hoch oder seitlich wegwischen | 14.11.2026 |
| Tim mit Steckbriefwerten | Nojos Wunsch: alle Werte so, wie sie sind (190 cm, 88 kg, Ruhepuls 50, HbA1c 6,1, Basal 1,0, KE 12, Korrektur 55). Eigener abgeleiteter Körper `Patient_9_Tim`: gewichtsabhängige Größen ×88/66,5, kb1–kb3 so, dass Basal 1,0 den Nüchternwert hält. Ersetzt „nur Datensatzwerte“ | 14.11.2026 |
| Gurtpuls mit eigenem Ruhepuls | Gurtpuls wird um (eigener Ruhepuls − Ruhepuls der Figur) verschoben. Eigener Ruhepuls aus Apple Health oder Ruhemessung, nur auf dem Gerät. Gilt als Puls-Eingabe wie der Gurt, nicht als Therapie- oder Zuckerwert | 14.11.2026 |
| Tim als zehnte Figur | Auf Nojos Wunsch nach einem Steckbrief, der zu keinem Datensatzkörper passt (190 cm, Ruhepuls 50). Gewählt: Patient 9, nächste Therapie (Basal, Korrektur). Gezeigt werden nur Datensatzwerte; nicht Teil der Daily Dose | 14.11.2026 |
| Daily Dose of T1D (zuerst „Klarsicht“) | Tägliche Herausforderung nach Wordle-Art, auf Nojos Wunsch über die App-Sitzung: Datum (Europe/Berlin) bestimmt Person, Tagesmodus, Pen/Pumpe und Einladungen; ein Versuch, kein Neustart, eigener Speicher; Bewertung nach Konsens (klar/diesig/neblig/Nebelbank), Karte mit Stundenstreifen, Teilen nur durch den Nutzer, Ergebnis, Tageskurve, Werte, Kalender und Verteilung auf einer Karte. `13_Daily_Dose.md` | 14.11.2026 |
| Tagesmodi | Schwangerschaft (Woche 6–40), zweite Zyklushälfte, 4 h Schlaf, Hitzetag, Morgen nach Alkohol; je Modus Quelle und Personenzahl in der App. Basal gilt als eingestellt (Nüchternwert bleibt), KE- und Korrekturfaktor bleiben; Alkohol an den Unterzuckern kalibriert, nicht an der Spitze. Krankheit und Stress bewusst nicht. Werte in `12_Tagesmodi.md` | 14.11.2026 |
| Eigene Person: 20 Körper, 5. Frage, Insulin fein | Grundlage ist jetzt der ähnlichste aller 20 Datensätze; neue Frage „harter Sport hebt“; „Insulinwirkung fein“ in fünf Stufen (×0,7 bis ×1,4) skaliert kb1–kb3 und alle Dosen gegenläufig, die Kurve bei passender Therapie bleibt exakt gleich. Neutrale Benennung statt „bei mir“, kein Alter bei der eigenen Person | 14.11.2026 |
| Anzeige unter dem Sensorwert | „letzter Messwert vor X min“ statt „dein Körper vor etwa …“: zeigt, wie alt die Zahl ist; die Sensorverzögerung steht weiter in den Erklärtexten | 14.11.2026 |
| Herzfrequenz-Kinetik | Puls einer Einheit aus dem Kinetikmodell von Svendby 2016 statt als Rechteck. Intensität in der App bleibt ein Herzfrequenzziel; harte Einheiten driften nach oben, der Pulsgurt umgeht die Kinetik (Changelog Nachtrag 48) | 18.11.2026 |
| Insulinaufnahme 70 min | `tmaxI` 50 → 70 min nach einem nachgerechneten Clamp (Heise 2017: Wirkmaximum ~131 min, Nebel vorher 91, jetzt 110) und dem Mahlzeitentest von Hirsch 2024 (Anstieg 105 ± 42 mg/dL, Nebel vorher +31, jetzt +41). Größter Wert, der Fachinformation und alle Prüfungen hält. Fett-Insulinresistenz neu gefittet (0,018). Der größere Teil des flachen Anstiegs liegt an den Quellsätzen und ist offen (Changelog Nachtrag 49) | 25.11.2026 |
| Insulinwirkung je Person neu verteilt | Transport `kb1` × 0,25, je Person Verwertung `kb2` und Leberhemmung `kb3` so nachgestellt, dass Basalrate und Mahlzeitenbolus des Datensatzes gleich wirken. 37 g steigen jetzt um 100 ± 28 mg/dL (Hirsch 2024: 105 ± 42, Quelle 48), Clamp-Maximum 139 min. Fett, Eiweiß und Nachwirkung neu eingestellt. Neuer Prüfstand gegen das DPV-Register: Schwankung passt, Zeit im Ziel noch zu hoch; Tiefs sind häufiger, Alkoholmodus offen (Changelog Nachtrag 50) | 07.12.2026 |
| Tagesmuster in beiden Modi | Dawn bei 14 von 20 Personen (+19 bis +58 % Bedarf, 3–10 Uhr, Basal gleicht nicht aus), Empfindlichkeit von Tag zu Tag sd 0,15, Kohlenhydrate mit Richtung geschätzt (gegessen = geschätzt × (1,08 + 0,001·g)). Die Achterbahn im ganzen Alltag schwankt im Tag nur noch mit sd 0,15 statt 0,25. Hebt die bisherige Grenze „kein Dawn“ (Doc 10 §13) auf | 07.12.2026 |
| Schwere Unterzuckerung | Beide Modi, wach und im Schlaf: 15 min Blut unter 40 → bewusstlos, keine eigenen Eingaben. Nach 15 min Glukagon (als 20 g Glukose ins Blut, an Rickels 2016 geeicht), wenn nötig Rettungsdienst; ab 70 wach, 2 h Notaufnahme, dann geht der Tag weiter. Keine Gegenregulation in der Engine | 07.12.2026 |
| Harte Belastung | `p2` × 1,5: 13 min bei 93 % heben im Median +35 mg/dL (Sigal 1994: +27). 80 % hebt weiter kaum, offen | 07.12.2026 |
| Bewegung beenden | Eine laufende Einheit lässt sich mit „Aufhören“ beenden; das zählt als Entscheidung | 07.12.2026 |
| Prüfstand als Test | `npm run pruefstand`: 20 Personen, 15 Tage, Korridor für Zeit im Ziel, CV, Abstand gewissenhaft – naiv und Bewusstlosigkeit; außerhalb Exitcode 1 | 07.12.2026 |
| App auf Englisch | Die iPhone-App hat eine englische Seite aus den Website-Übersetzungen (`engine/scripts/i18n-en.mjs`) plus eigenen App-Texten (`mobile/scripts/app-en.mjs`). Die App startet englisch, außer ihre Sprache ist Deutsch (iPhone-Sprache oder iOS-Einstellung unter nebel. › Sprache, dafür `CFBundleLocalizations` en/de). Umschalten geht auch in der App; diese Wahl gilt, bis sich die Sprache in iOS ändert. Anders als auf der Website teilen beide Sprachen einen Spielstand | 09.12.2026 |
| Zurück in Reality | Wer Reality schon hatte und über den Zeitraffer zurück auf 1× geht, ist ohne Rückfrage wieder in Reality: Uhr auf jetzt vorgerechnet, Pulsgurt und Alarme wieder an (vorher blieb es bei „nur langsamer“) | 09.12.2026 |
