// Baut die Schritte fuer die Store-Bilder mit Text (Stil Papier) und rendert sie.
// Vorher: in mobile/ "python -m http.server 8766 --bind 127.0.0.1" und headless Chrome auf Port 9333.
// Aufruf aus mobile/: node store-bilder/rahmen/bilder.mjs  -> store-bilder/text/1-...png
import { writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
const B = "http://127.0.0.1:8766/store-bilder/rahmen/";
const slide = (img, eye, h, s) => B + "slide.html?" + new URLSearchParams({ v: "papier", img, eye, h, s });
const steps = [
  { url: B + "sperre.html", wait: 1200, shot: "_sperre" },
  { url: slide("../2-sim.png", "nebel. · Simulator", "Was der Zucker nach dem <em>Frühstück</em> macht", "Lena hat gegessen und Insulin gegeben. Trotzdem steigt der Wert erst mal."), shot: "1-simulation" },
  { url: slide("../1-home.png", "nebel. · Personen", "Neun Personen zur <em>Auswahl</em>", "Bei gleicher Mahlzeit sieht die Kurve bei jeder anders aus. Pumpe oder Pen stellst du selbst ein."), shot: "2-personen" },
  { url: slide("../3-meal.png", "nebel. · Essen", "Wie viele <em>Kohlenhydrate</em> hat das?", "Schätzen musst du selbst. Fett und Eiweiß lassen den Zucker Stunden später noch steigen."), shot: "3-essen" },
  { url: slide("../4-bolus.png", "nebel. · Insulin", "Insulin wirkt nicht <em>sofort</em>", "Nach dem Spritzen dauert es eine ganze Weile, bis der Zucker sinkt."), shot: "4-insulin" },
  { url: slide("../6-daily.png", "nebel. · Daily Dose of T1D", "Jeden Tag eine neue <em>Person</em>", "Eine kurze Nacht, Hitze oder Alkohol machen den Tag schwerer. Du hast einen Versuch, das Ergebnis kannst du teilen."), shot: "5-daily-dose" },
  { url: slide("../text/_sperre.png", "nebel. · iPhone", "Der Wert auf dem <em>Sperrbildschirm</em>", "Wird der simulierte Wert zu hoch oder zu tief, meldet sich das iPhone, auch nachts."), shot: "6-sperrbildschirm" },
  { url: slide("../5-review.png", "nebel. · Auswertung", "Abends siehst du, wie der <em>Tag</em> lief", "Wie lange der Zucker im Zielbereich war und wie oft er zu tief lag."), shot: "7-auswertung" },
].map((s) => ({ wait: 1200, ...s }));
writeFileSync("store-bilder/rahmen/_steps.json", JSON.stringify(steps));
execFileSync("node", ["store-bilder/rahmen/render.mjs", "store-bilder/rahmen/_steps.json", "store-bilder/text"], { stdio: "inherit" });
