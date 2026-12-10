// Sprachwahl beim Start (LANG_DE/LANG_EN in app-patches.mjs): Englisch, außer die App-Sprache ist Deutsch.
// Eine Wahl in der App gilt nur, solange die Systemsprache dieselbe ist wie beim Wählen.
import vm from "node:vm";
import { describe, expect, it } from "vitest";
import { LANG_DE, LANG_EN } from "../scripts/app-patches.mjs";

function run(script, { device, pref, nav }) {
  let went = null;
  const ctx = {
    localStorage: { getItem: () => pref ?? null },
    location: { hash: "#daily", replace: (u) => { went = u; } },
    document: { write() {} },
    navigator: { language: nav },
  };
  ctx.window = { NEBEL_DEVICE_LANG: device };
  vm.runInNewContext(script.replace(/^<script>|<\/script>$/g, ""), ctx);
  return went;
}

describe("Sprache beim Start", () => {
  it("nicht deutsch: englisch, Sprungziel bleibt", () => {
    expect(run(LANG_DE, { device: "en" })).toBe("en/index.html#daily");
    expect(run(LANG_EN, { device: "en" })).toBe(null);
  });
  it("deutsch bleibt deutsch", () => {
    expect(run(LANG_DE, { device: "de" })).toBe(null);
    expect(run(LANG_EN, { device: "de" })).toBe("../index.html#daily");
  });
  it("Wahl in der App gilt bei gleicher Systemsprache", () => {
    expect(run(LANG_DE, { device: "de", pref: "en:de" })).toBe("en/index.html#daily");
    expect(run(LANG_EN, { device: "en", pref: "de:en" })).toBe("../index.html#daily");
  });
  it("neue Systemsprache in den iPhone-Einstellungen gewinnt", () => {
    expect(run(LANG_DE, { device: "de", pref: "en:en" })).toBe(null);
    expect(run(LANG_DE, { device: "en", pref: "de:de" })).toBe("en/index.html#daily");
  });
  it("ohne Angabe aus der App: navigator.language, ohne alles englisch", () => {
    expect(run(LANG_DE, { nav: "de-AT" })).toBe(null);
    expect(run(LANG_DE, { nav: "fr-FR" })).toBe("en/index.html#daily");
    expect(run(LANG_DE, {})).toBe("en/index.html#daily");
  });
});
