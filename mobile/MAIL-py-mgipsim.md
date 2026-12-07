# Entwurf: Mail an Prof. Ali Cinar (py-mgipsim), App Store

Zweck: Die Zustimmung vom 28.10.2026 deckt die Website und „die zehn Sätze“. Für die
iPhone-App fehlen zwei Dinge: (1) die Weitergabe über Apples App Store, dessen
Nutzungsbedingungen nach Ansicht der FSF mit GPL-3.0 § 10 kollidieren, und (2) inzwischen
werden alle zwanzig Parametersätze ausgeliefert, nicht zehn.
Dazu Antwort auf Cinars Mail vom 22.11.2026 (Puls steigt auch bei Stress, Wirkung auf den
Zucker umgekehrt; Vorsicht bei Pulsdaten von Uhr oder Gurt).
Als Antwort auf seine Mail vom 22.11.2026 schicken, an alle (er hat Prof. Rashid und die
neue Adresse von Dr. Siket eingetragen). Antwort als PDF außerhalb des Repos sichern, wie
die erste (docs/31, Punkt 8).
Die Mail verspricht, erst nach seinem OK zu veröffentlichen: In App Store Connect vorher
auf „Diese Version manuell veröffentlichen“ stellen.

---

**Subject:** Re: [Ext]Redistributing ten ExtHovorka virtual patient parameter sets (py-mgipsim) in a free educational T1D simulator

Dear Professor Cinar, dear Professor Rashid, dear Dr. Siket,

thank you for your last message, and for trying nebel. I was glad to hear the simulation
gave you useful information.

Your point about heart rate has stayed with me. The strap only sees the pulse, not the
reason behind it, and stress pushes glucose the other way. For now the app cannot tell the
two apart, so a raised heart rate from the strap is treated as activity. I looked at using
step counts as a second signal, but I'm not convinced it would add enough, so I've left it
for now. I'd like to come back to it later, and if you know how others handle this, I'd be
very happy to hear your thoughts.

In the meantime the iPhone version is ready. Besides the simulator it has a home-screen
widget, the simulated value on the lock screen, alarms for simulated lows and highs, and the
Bluetooth heart-rate strap. If you'd like to try it, the test version can be installed with
Apple's TestFlight app: https://testflight.apple.com/join/HffA9J6Q

Before it goes public on the App Store, I have two questions:

1. **App Store distribution.** The parameter file stays a separate file under GPL-3.0, with
   the license text and a link to the full source code (github.com/NojoMcDybo/nebel) inside
   the app. Apple's App Store terms, however, add usage rules that the Free Software
   Foundation considers "further restrictions" under GPL-3.0 section 10. Would you allow me,
   as copyright holders, to distribute the parameter file through the App Store as part of
   the free nebel. app (an additional permission under GPL-3.0 section 7)?

2. **All twenty subjects.** In October I wrote about ten parameter sets. The current version
   uses all twenty virtual subjects from commit b985f8c, unchanged, to cover a wider range of
   bodies. Is that fine with you as well?

The app is free, has no ads, accounts or tracking, and sends no data anywhere. Like the
website, it opens with the notice that it is a learning tool, not a medical device and not
for insulin dosing, and users have to confirm it first. Its legal page credits py-mgipsim
and the Illinois Institute of Technology.

The app is already in Apple's review, but I will only release it once I've heard from you.
A short "yes" to both points would be enough. If you'd rather I didn't use the App Store,
that's completely fine, and I'll find another way.

Best wishes,
Noah
