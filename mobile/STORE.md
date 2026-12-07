# nebel. im App Store

Arbeitsstand für den ersten Eintrag in App Store Connect. Texte zum Einfügen, Angaben zum Anklicken.

## Technik (im Repo erledigt)

- Bundle-ID `de.nojo.nebel`, Widget `de.nojo.nebel.NebelWidget`, App Group `group.de.nojo.nebel`.
- Nur iPhone (`TARGETED_DEVICE_FAMILY = 1`, gesetzt in `scripts/add-widget.rb`), damit keine iPad-Bildschirmfotos nötig sind.
- `PrivacyInfo.xcprivacy` in App und Widget: kein Tracking, keine erhobenen Daten, UserDefaults nur für die App Group (Grund 1C8F.1).
- `ITSAppUsesNonExemptEncryption = false`: keine eigene Verschlüsselung, die Exportfrage entfällt bei jedem Upload.
- Signierter Bau und Upload: `.github/workflows/mobile.yml`, von Hand starten mit Haken „appstore“. Braucht:
  - Repo-Variable `APPLE_TEAM_ID` (Team-ID aus developer.apple.com > Membership).
  - Secrets `ASC_KEY_ID`, `ASC_ISSUER_ID`, `ASC_KEY_P8` (App Store Connect > Benutzer und Zugriff > Integrationen > Team-Schlüssel, Rolle **Admin**, damit Xcode Zertifikat und Profile selbst anlegen darf; die .p8 gibt es nur einmal zum Download).
- Version 1.0, Buildnummer = Laufnummer des Workflows.

## App-Eintrag

| Feld | Wert |
|---|---|
| Name | nebel. – Diabetes-Simulator |
| Untertitel (30) | Ein Tag mit Typ 1 zum Spielen |
| Primäre Sprache | Deutsch |
| Kategorie | Bildung, zweite: Gesundheit und Fitness |
| Preis | Gratis, alle Länder (oder nur DE/AT/CH zum Start) |
| Datenschutz-URL | https://nojomcdybo.github.io/nebel/rechtliches.html |
| Support-URL | https://nojomcdybo.github.io/nebel/ |
| Marketing-URL | https://nojomcdybo.github.io/nebel/ |
| Copyright | 2026 (Name wie im Impressum) |

Falls „nebel.“ als Name belegt ist, hilft der Zusatz nach dem Gedankenstrich; der Name unter dem Symbol auf dem iPhone bleibt „nebel.“.

### Werbetext (170)

Wie fühlt sich ein Tag mit Typ-1-Diabetes an? Essen, spritzen, bewegen – und einem Sensor vertrauen, der hinterherhinkt. Zum Mitfühlen, nicht zum Behandeln.

### Beschreibung

nebel. lässt dich einen Tag mit Typ-1-Diabetes durchspielen. Du begleitest eine erfundene Person mit eigenem Körper und eigener Therapie, isst mit ihr, gibst Insulin, gehst trainieren und siehst, wie der Zucker darauf reagiert. Manchmal sofort, oft erst eine Stunde später.

Gedacht ist die App für Angehörige, Freundinnen und Freunde, Lehrkräfte und alle, die verstehen wollen, warum Menschen mit Typ 1 ständig rechnen und trotzdem nicht alles im Griff haben.

Was drin ist:
• Neun Personen mit unterschiedlichen Körpern, Pumpe oder Pen
• Echtzeit oder schneller Vorlauf bis 300-fach
• Ganzer Alltag auf Wunsch: Stress, Unterzucker beim Einkaufen, Katheterknick, schlechte Nächte
• Daily Dose of T1D: jeden Tag eine neue Person, ein Versuch, eine Karte zum Teilen
• Pulsgurt per Bluetooth: Dein eigener Puls bewegt die simulierte Person mit
• Alarme bei zu tiefen oder zu hohen simulierten Werten, auch nachts, wie bei einem echten Sensor
• Widget und Live-Aktivität auf dem Sperrbildschirm

Was nicht drin ist:
nebel. ist ein Lernwerkzeug und kein Medizinprodukt. Die App fragt keine echten Blutzucker- oder Insulinwerte ab, rechnet keine Dosis aus und ersetzt keine Schulung. Alle Personen sind erfunden.

Deine Daten bleiben auf dem iPhone. Kein Konto, keine Werbung, kein Tracking. Puls aus dem Gurt oder aus Health wird nur dort verwendet und nirgendwohin geschickt.

Das Modell beruht auf veröffentlichten Simulatoren und Studien; Quellen und Lizenzen stehen in der App unter „Impressum · Datenschutz · Lizenzen“.

### Schlüsselwörter (100)

Typ 1,Diabetes,T1D,Simulator,Insulin,Blutzucker,CGM,Angehörige,Lernen,Pumpe,Pen,Unterzucker

### Neu in dieser Version

Erste Version im App Store.

## App-Datenschutz (Fragebogen)

- Erhebst du Daten von dieser App? **Nein, wir erheben keine Daten.**
  Begründung: Apple zählt nur Daten, die das Gerät verlassen. Puls, Ruhepuls und Spielstand bleiben lokal.

## Altersfreigabe (Fragebogen)

Alles „Keine“, außer **Medizinische oder behandlungsbezogene Informationen: Selten/gering**. Ergebnis voraussichtlich 9+ oder 12+.

## Hinweise für die Prüfung (App Review Information)

Kein Login nötig. Beim ersten Start erscheint ein Hinweis (Lernwerkzeug, kein Medizinprodukt); danach eine Person wählen und die Simulation läuft.

Native features beyond the web version: home-screen widget and Live Activity (lock screen and Dynamic Island) showing the simulated value; Bluetooth heart-rate strap that keeps working with the screen locked; Apple Health read-out of heart rate; AlarmKit alarms and local notifications for simulated night lows. They switch on in real-time mode (speed 1x, "Echtzeit").

nebel. is an educational simulator of type 1 diabetes for family and friends. All persons are fictional. The app does not accept real glucose or insulin values and never calculates doses.

Optional hardware: a Bluetooth heart-rate strap (standard Heart Rate Service 0x180D). Its pulse moves the simulated person; without a strap everything is simulated. Background Bluetooth keeps the strap connected while the screen is locked so the simulation can follow the user's real activity.

HealthKit: read-only, heart rate and resting heart rate, to fill gaps when the strap disconnected and to scale the strap pulse to the user's resting pulse. Nothing is written to Health and nothing leaves the device.

AlarmKit / notifications: alarms when the simulated value goes too low or high, like a real CGM alert, so users experience night alarms. Optional, off unless the user enables the real-time mode.

## Bildschirmfotos

Pflicht: 6,9-Zoll-iPhone (1320 × 2868 oder 1290 × 2796), 3 bis 10 Bilder. Vorschlag:
1. Startseite mit Personenwahl
2. Simulation mit Kurve und Essen
3. Daily-Dose-Karte
4. Bewegungskarte mit Pulsgurt
5. Live-Aktivität auf dem Sperrbildschirm

Am einfachsten auf dem iPhone 13 aufnehmen (1170 × 2532) und auf 1284 × 2778 (6,5 Zoll, wird weiterhin angenommen) hochrechnen, oder die Seite im Browser auf 430 × 932 bei Faktor 3 abfotografieren.

## Stand 05.12.2026

- Erledigt im Developer-Konto: App Group `group.de.nojo.nebel`, App-ID `de.nojo.nebel` (HealthKit, App Groups), App-ID `de.nojo.nebel.NebelWidget` (App Groups). Team-ID `487ZSMTYCY`.
- Vorhanden: Admin-Teamschlüssel „GitHub TestFlight“ (Key-ID `944656J8VB`, von der Notch), Issuer-ID `89e78b36-4d9a-4c17-a54e-e406049687a9`. nebel. kann ihn mitbenutzen.
- Ins Repo eintragen (selbst ausführen, die .p8 ist dieselbe wie bei der Notch):

```bash
gh variable set APPLE_TEAM_ID -R NojoMcDybo/nebel --body 487ZSMTYCY
gh secret set ASC_KEY_ID -R NojoMcDybo/nebel --body 944656J8VB
gh secret set ASC_ISSUER_ID -R NojoMcDybo/nebel --body 89e78b36-4d9a-4c17-a54e-e406049687a9
gh secret set ASC_KEY_P8 -R NojoMcDybo/nebel < Pfad\zu\AuthKey_944656J8VB.p8
```

- App-Eintrag angelegt: „nebel. – Diabetes-Simulator“, Apple-ID 6843185732, Deutsch, SKU `nebel-ios`, Version 1.0 in Vorbereitung.
- Eingetragen: Werbetext, Beschreibung, Schlüsselwörter, Support-/Marketing-URL, Copyright „2026 Noah Dybowski“, Untertitel, Kategorien Bildung + Gesundheit und Fitness, Datenschutz-URL, Datenschutz „Keine Daten erfasst“ (gesichert, noch nicht „Veröffentlichen“ geklickt).
- Erledigt (05.12.): Altersfreigabe 16+; Preis gratis; Verfügbarkeit 174 Regionen, alle außer China-Festland (bräuchte AIGC- und Sicherheitsnachweise), künftige Länder automatisch; Kontakt und Hinweise für die Prüfung; 5 Bildschirmfotos 1206 × 2622 (6,3 Zoll, Apple verlangt inzwischen dieses Format) in `store-bilder/`, erzeugt mit `store-bilder/shoot.mjs` (headless Chrome, `--remote-debugging-port=9333`, `www/` über `python -m http.server 8765`).
- TestFlight: intern Noah, Tim, Kolja; externe Gruppe „Freunde“ wartet auf Beta-Prüfung, öffentlicher Link https://testflight.apple.com/join/HffA9J6Q (geht nach der Freigabe).
- Erledigt (07.12.): Medizinprodukt-Angabe „nein“ (Seite App-Prüfungsrichtlinien); App-Datenschutz veröffentlicht; Build 44 der Version 1.0 zugeordnet.
- Inhaltsrechte (07.12.): „Ja, Inhalte Dritter, Rechte vorhanden“ (Personenwerte aus py-mgipsim unter GPL-3.0 mit Zustimmung der Autoren, Schriften).
- Händlerstatus (07.12.): „kein Händler“ (Geschäftliches → Compliance-Anforderungen einhalten; gilt fürs ganze Konto, bei Bezahl-Apps auf Händler wechseln).
- 07.12. abends: 7 neue Bildschirmfotos mit Text im Bild (Stil Papier rot, `store-bilder/text/`, erzeugt mit `node store-bilder/rahmen/bilder.mjs`, Reihenfolge Simulation, Personen, Essen, Insulin, Daily Dose, Sperrbildschirm, Auswertung) statt der 5 alten; Build 47 statt 44 zugeordnet.
- 07.12.2026: Version 1.0 (Build 47) zur Prüfung übermittelt, Status „Warten auf Prüfung“ (Apple: bis zu 48 Stunden). Veröffentlichung seit 07.12. manuell: erst nach Cinars OK zu App Store und 20 Parametersätzen (MAIL-py-mgipsim.md).

## Ablauf

1. Bundle-IDs und App Group im Developer-Konto (erledigt).
2. App in App Store Connect anlegen (Name, Bundle-ID, SKU `nebel-ios`).
3. API-Schlüssel anlegen, Team-ID als Variable und Schlüssel als Secrets ins Repo.
4. Workflow mit Haken „appstore“ starten → Build erscheint nach ca. 15 min unter TestFlight.
5. TestFlight intern auf dem eigenen iPhone testen (ersetzt SideStore).
6. Texte, Bilder, Datenschutz, Altersfreigabe eintragen, Build wählen, zur Prüfung einreichen.
