# Prüfung nebel. iPhone-App, 07.12.2026

Ziel: rechtliche Lücken und ausnutzbare Schwachstellen vor der Einreichung finden.
Geprüft wird, was im App Store landet: das IPA (Build-Stand 05.12.), der Quellstand
`main` (35944df) und die Bauwege dorthin.

## Plan

### A. Angriffsfläche (Modell)

| Fläche | Was rein kann | Was schiefgehen kann |
|---|---|---|
| WebView `index.html` | localStorage, URL/Hash, Teilen-Karte | XSS → Zugriff auf alle Brücken |
| Eigene Brücken `NebelHealth`, `NebelAlarm`, `NebelShare`, `NebelLive` | jedes JS in der WebView | Health-Puls auslesen und versenden, Wecker fluten, Speicher sprengen |
| Capacitor-Plugins BLE, Local Notifications | jedes JS | fremde BLE-Geräte, Mitteilungen |
| Pulsgurt (BLE 0x180D) | jedes Gerät in Funkreichweite | kaputte Pakete, falsche Werte |
| App Group / Widget | App-Code | Daten im geteilten Speicher |
| CI `.github/workflows` | Pushes, Abhängigkeiten, Actions | Schlüsselklau, manipulierter Build |
| Abhängigkeiten npm, SwiftPM, py-mgipsim | Upstream | bekannte Lücken, Lizenzen |

### B. Werkzeuge (von GitHub)

| Werkzeug | Quelle | Wofür |
|---|---|---|
| gitleaks | github.com/gitleaks/gitleaks | Geheimnisse in der ganzen Git-Historie |
| osv-scanner | github.com/google/osv-scanner | bekannte Lücken in package-lock, Package.resolved |
| zizmor | github.com/zizmorcore/zizmor | Sicherheitsfehler in GitHub Actions |
| semgrep CE | github.com/semgrep/semgrep | Muster in JS/TS/Swift (XSS-Senken, eval, Pfade) |
| npm audit, license-checker | npm / github.com/davglass/license-checker | Lücken und Lizenzen der Abhängigkeiten |

MobSF bräuchte Docker (nicht installiert); die IPA-Prüfung läuft deshalb von Hand
(Info.plist, Berechtigungen, Inhalt `public/`, Strings).

### C. Manuelle Prüfung

1. WebView: alle `innerHTML`/`insertAdjacentHTML`-Senken mit Herkunft der Daten,
   `location`/Hash-Auswertung, `JSON.parse` aus localStorage, CSP, externe Ladequellen.
2. Brücken: Eingaben prüfen (Bereiche, Mengen, Größen), wer sie aufrufen darf.
3. iOS: ATS, Berechtigungen, Hintergrundmodi, Datenschutz-Manifest gegen tatsächlich
   genutzte APIs (auch in Capacitor und Plugins), Widget-Speicher.
4. CI: Rechte, Pinning der Actions, Umgang mit dem .p8.

### D. Recht

1. Impressum (§ 5 DDG) und Datenschutzerklärung (DSGVO Art. 13, Art. 9 Gesundheitsdaten) in der App.
2. Medizinprodukt (MDR Regel 11) gegen tatsächliche Funktionen und Werbetext.
3. Lizenzen: GPL-3.0 im App Store, OFL-Schriften, Apache-2.0, Capacitor (MIT).
4. App-Review-Richtlinien 1.4.1, 2.5, 5.1.1, 5.1.3 (HealthKit).
5. Marken/Namen im Text, Altersfreigabe, Barrierefreiheit (BFSG), DSA.

## Gelaufene Werkzeuge

| Werkzeug | Ergebnis |
|---|---|
| gitleaks 8.30.1, 84 Commits + Arbeitsordner mobile/ | keine Geheimnisse, auch kein .p8 |
| osv-scanner 2.7.1, alle Lockfiles | 56 Lücken, **alle in Entwicklungspaketen** (vitest, vite, tar, cross-spawn, tinypool); nichts davon steckt im IPA |
| zizmor 1.33.1, beide Workflows | 14× Action nicht auf Commit-Hash festgelegt, 3× `persist-credentials` (artipacked) |
| semgrep 1.188, 112 Regeln (JS/TS/Swift/XSS/Secrets) auf Quellen + Inline-Skripte des IPA | 0 Treffer |
| Fuzz Pulsgurt-Werte 0, 1, 255, 1000, 65535 bpm gegen BeltEngine | Engine bleibt endlich, kein Absturz |

## Befunde

Schwere: **K** kritisch (vor Einreichung beheben), **M** mittel, **N** niedrig.

### K1 Impressum und Verantwortlicher fehlen in der App
Im IPA steht in `public/rechtliches.html` wörtlich `[Name fehlt: NEBEL_IMPRESSUM_NAME]`,
`[Anschrift fehlt: …]`, `[E-Mail fehlt: …]`, auch unter „Datenschutz → Verantwortlich“.
Ursache: `.github/workflows/mobile.yml`, Job `daten`, ruft `npm run viewer` ohne die
Variablen `NEBEL_IMPRESSUM_*` auf (pages.yml setzt sie). Der App-Store-Upload nutzt
dasselbe `www/`, **Build 44 ist also betroffen**.
Folgen: Pflichtangaben nach § 5 DDG / § 18 MStV fehlen, die Datenschutzerklärung nennt
keinen Verantwortlichen (Art. 13 Abs. 1 lit. a DSGVO), abmahnfähig; dazu sieht die App
für die Prüfung unfertig aus (Richtlinie 2.1).
Behebung: im Job `daten` beim Schritt „Seite bauen“ dieselben drei `env:` wie in
pages.yml setzen, neuen Build mit Haken „appstore“, Build 45 statt 44 der Version zuordnen.

### M1 Datenschutzerklärung ist auf die Website zugeschnitten
Die App zeigt dieselbe Seite: „Bereitstellung über GitHub Pages“, „deine Browserdaten löschen“.
Für die App falsch bzw. fehlt: Vertrieb über Apple (eigener Verantwortlicher), Löschen
durch Entfernen der App, gespeicherte Gerätekennung des Pulsgurts, Lücken-Journal
`nebel.gap.v1`, Widget-Speicher in der App Group, Mitteilungen/AlarmKit.
Behebung: eigener App-Abschnitt (oder eigene Seite `rechtliches-app.html` im Build).
Zuständig: app/ gehört der anderen Sitzung; Ersatzseite ginge über mobile/scripts/build.mjs.

### M2 GPL-3.0 im App Store nicht abgesichert
`personen-daten.js` steht unter GPL-3.0. Apples Nutzungsregeln gelten nach Auffassung
der FSF als „weitere Einschränkungen“ (GPL § 10), deshalb flog 2011 VLC aus dem Store.
Der Rechtscheck vom 12.11. (R10) bewertet nur die Website; dass die Zustimmung der
py-mgipsim-Autoren den App Store abdeckt, steht nirgends.
Behebung: Zustimmung schriftlich ausdrücklich auf App-Store-Vertrieb erweitern lassen
(Zusatzerlaubnis nach GPL § 7) und in docs/ ablegen. Nebenpunkt: Parameterwerte sind
womöglich gar nicht schutzfähig, darauf würde ich mich aber nicht verlassen.

### M3 Dynamic Island sieht aus wie ein echter CGM
Kompakt- und Minimalansicht zeigen nur Wert und Pfeil (`NebelWidget.swift:60–66`), ohne
„nebel.“ oder „Sim“. Wer selbst Typ 1 hat und daneben Dexcom/Libre nutzt, kann den
simulierten Wert für den eigenen halten. Sperrbildschirm, Widget und Alarme sind
dagegen sauber als „SIMULATION“ bzw. „simuliert“ markiert.
Behebung: Kennzeichen in compactLeading/minimal (z. B. Logo-Punkt oder „sim“).
Stützt zugleich die Abgrenzung zum Medizinprodukt.

### M4 Lizenzhinweise der eingebauten Bibliotheken fehlen
Capacitor (MIT), Cordova-Teile in Capacitor (Apache-2.0), @capacitor-community/bluetooth-le
und @capacitor/local-notifications (MIT) stecken im IPA. MIT und Apache verlangen den
Lizenztext bei Weitergabe; die Rechtsseite nennt nur Schriften, py-mgipsim und eigenen Code.
`belt.js` trägt die Hinweise als Kommentar, die übrigen nicht sichtbar.
Behebung: Abschnitt „Bibliotheken der App“ mit Namen, Lizenz, Copyright + MIT-Text in `lizenzen/`.

### N1 Keine Content-Security-Policy in der WebView
Heute kein Einfallstor: keine Netzzugriffe, keine fremden Skripte, URL-Hash per Regex
geprüft, einziges Freitextfeld (Name der eigenen Person) wird gefiltert (`cleanEigen`).
Käme je eine XSS-Lücke dazu, könnte sie über `NebelHealth` den Puls-Verlauf lesen und
versenden. Eine CSP mit `connect-src 'none'` würde das Versenden blockieren.
Ein Meta-Tag per app-patches.mjs reicht, muss aber mit Capacitor getestet werden.

### N2 Brücken prüfen Eingaben nicht
`NebelHealth.heartRate` nimmt beliebige Zeiträume (from=0 lädt die ganze Historie),
`NebelAlarm.replace` beliebig viele Wecker, `NebelShare` beliebig große Bilder. Aufrufen
kann sie nur eigenes JS, das heute begrenzt (Lücke höchstens 3 Tage). Robustheit, kein Exploit.

### N3 ~~Pulswerte ohne Plausibilitätsgrenze~~ (Fehlbefund)
**Korrektur 07.12.:** `src/belt.ts:51` verwirft schon heute alles außer 30–250 bpm; geprüft war nur der Parser. Kein Handlungsbedarf.

`parseHeartRate` (src/hr.ts) nimmt 0 bis 65535 bpm. Jedes BLE-Gerät mit Dienst 0x180D,
das der Nutzer einmal koppelt, kann Unsinn schicken. Der Fuzz zeigt: Engine bleibt stabil,
Ruhepulsmessung verwirft Werte außerhalb 35–110. Filter 25–250 bpm wäre billig.

### N4 CI-Härtung
Actions nur mit Tag statt Commit-Hash (14×), `persist-credentials` nicht abgeschaltet.
Echte Gefahr gering: nur offizielle `actions/*`, kein `pull_request_target`, der
App-Store-Schlüssel nur bei Handstart, .p8 wird gelöscht. Die öffentlichen Artefakte
(unsigniertes IPA) enthalten nichts Geheimes.

### N5 Daily Dose lässt sich wiederholen
„Ein Versuch pro Tag“ hängt an localStorage und der Geräteuhr. Uhr zurückstellen oder
App neu installieren gibt einen neuen Versuch und damit eine geschönte Teilen-Karte.
Ohne Rangliste folgenlos; nur relevant, falls je eine Bestenliste kommt.

### N6 Kleinere Punkte für die Prüfung
- 5.1.3: Ruhepuls aus Health und Gurt-Minutenwerte liegen in localStorage, das im
  iCloud-Geräte-Backup landet. Apple verbietet Gesundheitsdaten „in iCloud“; ob das
  Backup gemeint ist, ist offen. Risiko gering.
- Werbetext „Alarme bei zu tiefen oder zu hohen Werten, auch nachts, wie bei einem
  echten Sensor“: „simulierten“ ergänzen, sonst klingt es nach Überwachungsfunktion (MDR).
- `ALTAppGroups` (AltStore) und `~ipad`-Ausrichtungen in Info.plist sind Reste, harmlos.
- Rechtsseite verweist in der App auf „Pulsgurt-Test“ (puls.html). Funktioniert lokal,
  wirkt aber wie eine Testseite; ggf. umbenennen („Pulsgurt prüfen“).

## Nicht geprüft

- MobSF (braucht Docker), dynamische Prüfung auf echtem Gerät, Jailbreak-Szenarien.
- Markenrecherche für „nebel.“ und „Daily Dose of T1D“ (DPMA/EUIPO).
- engine/ und Website im Detail (gehören der anderen Sitzung); nur soweit im IPA.
- Barrierefreiheit (BFSG greift für eine kostenlose Lern-App ohne Kaufvorgang nicht).

## Reihenfolge

1. K1 beheben, neuer Build, Build 45 zuordnen. **Build 44 nicht einreichen.**
2. M3 und M4 im selben Build mitnehmen (beides in mobile/).
3. M2 klären (Mail an die py-mgipsim-Autoren), M1 mit der Sitzung für app/ abstimmen.
4. N-Punkte bei Gelegenheit.

## Stand 07.12. (behoben, noch nicht committet)

- K1: `mobile.yml` gibt `NEBEL_IMPRESSUM_*` an den Seitenbau; `scripts/build.mjs` bricht im CI ab, falls die Rechtsseite noch „fehlt: NEBEL_IMPRESSUM“ enthält.
- M3: Dynamic Island mit Kennzeichen „n.“ (kompakt und minimal, minimal ohne Wert) und „SIMULATION · NAME“ in der aufgeklappten Ansicht. Swift nur im CI baubar, lokal nicht übersetzt.
- M4: Rechtsseite der App um „Bibliotheken der iPhone-App“ ergänzt, MIT-Texte unter `www/lizenzen/MIT-*.txt`.

## App-Review-Durchlauf 07.12. (Prüflisten aus GitHub)

Quellen, nur gelesen, nichts installiert: cruisediary/apple-app-review-skills (31 Prüfpunkte
aus Ablehnungsfällen) und yohannescodes/apple-app-review-compliance (Richtlinien-Matrix,
Stand der Richtlinien 16.10.2026). Nicht zutreffend: Käufe/Abos, Konto und Kontolöschung,
ATT/Tracking, KI-Datenweitergabe, Inhalte anderer Nutzer, Sign in with Apple.

| Richtlinie | Ergebnis | Beleg / Maßnahme |
|---|---|---|
| 2.1 Vollständigkeit, keine Platzhalter | **war rot**, jetzt behoben | „[Name fehlt]“ im Impressum (K1); kein Lorem/TODO/„demnächst“ in der Oberfläche |
| 2.1 Prüfer kommt an alles | ok | kein Login, Hinweis + Person wählen; Reality und Pulsgurt in den Prüfhinweisen erklärt |
| 2.3.7 Name | ok | „nebel. – Diabetes-Simulator“, 27 Zeichen, kein Beta/Test |
| 2.3.10 andere Plattformen | behoben | „Gespeichert wird nur in diesem Browser“ → „auf diesem iPhone“; „Pulsgurt-Test“ → „Pulsgurt prüfen“ |
| 2.3 Bilder und Text passen zum Build | ok | Bilder aus dem echten Build; Werbetext „Alarme … wie bei einem echten Sensor“ → „simulierten“ ergänzen (N6) |
| 2.4.1 Ausrichtung | ok | Querformat erlaubt und getestet (812×375): Seite scrollt, nichts abgeschnitten |
| 2.5.4 Hintergrund | ok | nur `bluetooth-central`, echte Nutzung (Gurt bei gesperrtem iPhone), in Prüfhinweisen begründet |
| 2.5.10 SDK | ok | Xcode 26 (macos-26), Ziel iOS 15, AlarmKit/ActivityKit mit Verfügbarkeitsprüfung, kein UIWebView |
| 4.2 Mindestfunktion („nur Website“) | **Risiko** | Capacitor-App, Oberfläche gleich der Website. Dafür: Widget, Live-Aktivität, HealthKit, Pulsgurt, AlarmKit-Wecker, Mitteilungen. In den Prüfhinweisen ausdrücklich als nur-App-Funktionen nennen (Text unten) |
| 1.4.1 Medizin | ok | Hinweis vor dem Start, keine echten Werte, keine Dosis; Alarme, Widget, Sperrbildschirm als simuliert markiert; Dynamic Island jetzt auch (M3) |
| 5.1.1 Datenschutz-URL, Zwecktexte | ok, mit M1 | Zwecktexte für Bluetooth, Health lesen/schreiben, AlarmKit vorhanden; App-Abschnitt der Erklärung fehlt noch (M1) |
| 5.1.1(ii) Zeitpunkt der Abfragen | ok | nichts beim Start; Wecker erst beim Einschalten von Reality, Health erst nach dem Verbinden des Gurts |
| 5.1.3 Gesundheitsdaten | ok, Restrisiko | nur lesen, nichts schreiben, nichts verlässt das Gerät; lokale Kopie im Geräte-Backup (N6) |
| Datenschutz-Manifest | ok | App, Widget, Capacitor, Cordova haben eigene; keine erhobenen Daten |
| Widget/Live-Aktivität passt zur App | ok | zeigt nur den Stand aus der App, Hinweis ohne Reality |

Vorschlag zusätzlich für die Prüfhinweise (englisch, vor den vorhandenen Absätzen):

> Native features beyond the web version: home-screen widget and Live Activity (lock screen
> and Dynamic Island) showing the simulated value; Bluetooth heart-rate strap that keeps
> working with the screen locked; Apple Health read-out of heart rate; AlarmKit alarms and
> local notifications for simulated night lows. They switch on in real-time mode (speed 1×, "Echtzeit").

## Darstellungsfehler 07.12. (vom iPhone gemeldet)

Zahl oben verschwindet nach dem Scrollen nach unten; nach Seitenwechsel lila Haarstrich.
Im DOM stimmt alles (Zahl, Filter, Lage geprüft), Chrome zeichnet richtig: WebKit-Fehler der
unscharf gefilterten Anzeige (`filter: blur`) in der scrollenden, selbst gefilterten Seite.
Behoben per App-CSS (`app-patches.mjs`): eigene feste Ebene für `.readout`
(`will-change: filter; transform: translateZ(0)`, ohne Rückseite), dazu `caret-color: transparent`
gegen einen möglichen Eingabestrich. **Auf dem iPhone noch nicht bestätigt**, nur per TestFlight prüfbar.
Die grauen Flecken hinter der Zahl sind kein Fehler: Die Simulationsseite ist durchsichtig,
durch sie scheint die unscharfe Startseite (so auch auf der Website).
Die Website hat denselben Fehler in Safari; Korrektur dort gehört in app/template.html.

## Stand 07.12., zweite Runde (noch nicht committet)

- Prüfhinweise in App Store Connect um die nur-App-Funktionen ergänzt (4.2), Beschreibung „simulierten Werten“; beides gespeichert und nach Neuladen geprüft. STORE.md nachgezogen.
- M1: `scripts/build.mjs` baut eine App-Fassung der Rechtsseite: Bezug über Apple statt GitHub Pages, Speicher auf dem iPhone statt Browser, alle App-Schlüssel (`nebel.hr.device`, `nebel.hr.counts`, `nebel.alarme.v1`, `nebel.gap.v1`), Widget-Speicher, Wecker, Löschen durch Entfernen der App, Widerruf in den iPhone-Einstellungen. Jeder Anker muss genau einmal vorkommen, sonst bricht der Bau ab (ändert die andere Sitzung den Text, fällt es sofort auf).
- M2: Mailentwurf an Prof. Cinar in `MAIL-py-mgipsim.md` (App Store + inzwischen 20 statt 10 Parametersätze). Abschicken: Nojo.
- N3: Fehlbefund, gestrichen.
- Weiter offen: N1 (CSP, braucht Test auf dem Gerät), N2, N4, N5, N6 (Backup) – alle niedrig.
