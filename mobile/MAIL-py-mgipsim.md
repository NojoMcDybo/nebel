# Entwurf: Mail an Prof. Ali Cinar (py-mgipsim): App Store, Puls, Fragen zu den Sätzen

Zweck: Die Zustimmung vom 28.10.2026 deckt die Website und „die zehn Sätze“. Für die
iPhone-App fehlen zwei Dinge: (1) die Weitergabe über Apples App Store, dessen
Nutzungsbedingungen nach Ansicht der FSF mit GPL-3.0 § 10 kollidieren, und (2) inzwischen
werden alle zwanzig Parametersätze ausgeliefert, nicht zehn. Seit Nachtrag 50 (07.12.2026)
stellt Nebel außerdem drei Raten je Person beim Laden nach (`kb1`, `kb2`, `kb3`); die Datei
`personen-daten.js` bleibt unverändert. Die Mail legt das offen.
Dazu Antwort auf Cinars Mail vom 22.11.2026 (Puls steigt auch bei Stress, Wirkung auf den
Zucker umgekehrt; Vorsicht bei Pulsdaten von Uhr oder Gurt) und die Fragen, die bei der
Recherche offen blieben: Herkunft der Sätze (flacher Mahlzeitenanstieg), Stressmodell der
Gruppe, Sätze für Jugendliche, Angebot eines Abgleichs auf Kennzahlenebene.
Die Zustimmung steht vorn und ist mit einem kurzen „Ja“ erledigt. Die Fragen stehen
danach und ausdrücklich ohne Eile, damit sie die Freigabe nicht aufhalten.
Als Antwort auf seine Mail vom 22.11.2026 schicken, an alle (er hat Prof. Rashid und die
neue Adresse von Dr. Siket eingetragen). Antwort als PDF außerhalb des Repos sichern, wie
die erste (docs/31, Punkt 8).
Die App ist vor dem Versand veröffentlicht (Entscheidung 09.12.2026); die Mail sagt das
offen und bietet an, sie sofort herauszunehmen oder zu ändern. Erst nach dem Release
schicken, damit „is now on the App Store“ stimmt. Vor dem ersten Update
mit Nachtrag 50 auf der Rechtsseite ergänzen, dass Nebel die Sätze beim Laden anpasst
(die Mail kündigt das an).

---

**Subject:** Re: [Ext]Redistributing ten ExtHovorka virtual patient parameter sets (py-mgipsim) in a free educational T1D simulator

Dear Professor Cinar, dear Professor Rashid, dear Dr. Siket,

thank you for your last message, and for trying nebel. I was glad to hear the simulation
gave you useful information.

Your point about heart rate has stayed with me. The strap only sees the pulse, not the
reason behind it, and stress pushes glucose the other way. For now the app cannot tell the
two apart, so a raised heart rate from the strap is treated as activity. I looked at using
step counts as a second signal, but I'm not convinced it would add enough, so I've left it
for now. Your group has published a model for the effect of psychological stress on
glucose (Ahmadasas et al., 2024). Are the equations available, and could nebel use them?

In the meantime the iPhone version is out. Besides the simulator it has a home-screen
widget, the simulated value on the lock screen, alarms for simulated lows and highs, and the
Bluetooth heart-rate strap. It is now on the App Store, free of charge:
https://apps.apple.com/app/id6843185732
The test version can still be installed with Apple's TestFlight app:
https://testflight.apple.com/join/HffA9J6Q

Since your permission so far covers the website and ten parameter sets, I have two
questions about the app:

1. **App Store distribution.** The parameter file stays a separate file under GPL-3.0, with
   the license text and a link to the full source code (github.com/NojoMcDybo/nebel) inside
   the app. Apple's App Store terms, however, add usage rules that the Free Software
   Foundation considers "further restrictions" under GPL-3.0 section 10. Would you allow me,
   as copyright holders, to distribute the parameter file through the App Store as part of
   the free nebel. app (an additional permission under GPL-3.0 section 7)?

2. **All twenty subjects.** In October I wrote about ten parameter sets. The app uses all
   twenty virtual subjects from commit b985f8c, to cover a wider range of bodies. The
   parameter file itself is unchanged. From the next update on, nebel's own code adjusts
   three rate constants per subject when it loads them (see the meal question below), and
   the legal page will say so. Is that fine with you as well?

The app is and will stay free: no price, no in-app purchases, no ads, no accounts or
tracking, and it sends no data anywhere. Like the
website, it opens with the notice that it is a learning tool, not a medical device and not
for insulin dosing, and users have to confirm it first. Its legal page credits py-mgipsim
and the Illinois Institute of Technology.

I released it before hearing from you, and I want to be upfront about that. If anything
should be reconsidered, I can take the app off the App Store within a day and make changes
quickly. Until I have your OK, I won't promote it in any way: no posts, no links on the
website, no announcements. A short "yes" to both points would be enough. If you'd rather I didn't use the App
Store, that's completely fine, and I'll remove it.

The rest has nothing to do with the permission and is not urgent.

With their own basal rates and carb ratios, the twenty subjects rose by 48 ± 17 mg/dL on
average after 37 g of fast carbohydrate with a bolus. Hirsch et al. (2024) measured
105 ± 42 mg/dL for that meal. The sets move glucose into the peripheral compartment quickly
(S_IT = kb1/ka1, median 121 vs. 51.2 in Hovorka et al. 2004) and use it slowly there
(S_ID = kb2/ka2, 1.1 vs. 8.2; both × 10⁻⁴ min⁻¹ per mU/L). To compensate, nebel scales kb1
by 0.25 and refits kb2 and kb3 per subject, so that each subject's basal rate and carb ratio
still hold. The same meal now rises by 100 ± 28 mg/dL. How were the twenty sets estimated,
and were they checked against meal responses? I may well have missed something, and would
rather fix it at the source.

Are there parameter sets for children or adolescents, for example fitted to T1DEXIP?
Parents of children with type 1 diabetes are among the people nebel is meant for.

Since your group works with T1DEXI, nebel's results for the twenty subjects (time in range,
time below range, variability) might be useful as a comparison. I'd be glad to share them
in whatever form helps.

Best wishes,
Noah
