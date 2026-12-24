// Klausur-Camp: je Thema eine Station (Erklärung, Training, Prüfungs-Check), dazu Probe-Klassenarbeit mit Punkten,
// Könnens-Ampel und Schatztruhe. Reine Logik ohne Oberfläche, wird nach logic.js geladen.
// Ein Fach macht mit, wenn es «camp: true» hat und seine Themen «kann» (Fähigkeiten) und «pruefung» (Bauplan) haben.
(function (root) {
  "use strict";
  const L = root.LN, LOHN = L.LOHN;
  Object.assign(LOHN, { campStart: 30, campStartTokens: 2, gold: 20, silber: 12, bronze: 5, truhe: 100, truheTokens: 3 });

  // Klausur-Bonus: In einem Fach mit Camp zählt in den drei Wochen vor der Arbeit alles doppelt (Münzen und XP)
  const CAMP_TAGE = 21;
  function bonusFaktor(fach, datum, heute) {
    if (!fach || !fach.camp || !L.gueltigesDatum(datum)) return 1;
    const d = L.tageBis(heute, datum);
    return d >= 0 && d <= CAMP_TAGE ? 2 : 1;
  }

  // Ab 60 % im Check ist die Station geschafft, ab 80 % gibt es Gold, Bronze ab 20 %.
  const GESCHAFFT = 60;
  const leer = () => ({ start: "", training: {}, medaillen: {}, truhe: "" });
  const campStand = (s, fid) => s.camp[fid] || leer();
  const hole = (s, fid) => s.camp[fid] || (s.camp[fid] = leer());
  const medaille = (prozent) => (prozent == null ? "" : prozent >= 80 ? "gold" : prozent >= GESCHAFFT ? "silber" : prozent >= 20 ? "bronze" : "");
  function campStarten(s, fid, heute) {
    const c = hole(s, fid); if (c.start) return false;
    c.start = heute; s.muenzen += LOHN.campStart; s.tokens += LOHN.campStartTokens;
    return true;
  }
  function campTraining(s, fid, thema, heute) { const c = hole(s, fid); if (c.training[thema]) return false; c.training[thema] = heute; return true; }
  // Ergebnis eines Prüfungs-Checks: Münzen nur für eine bessere Medaille als bisher, Token für Gold oder fürs erste Bestehen
  function campCheck(s, fid, thema, prozent, faktor) {
    const c = hole(s, fid), alt = c.medaillen[thema], wert = (p) => LOHN[medaille(p)] || 0;
    const muenzen = Math.max(0, wert(prozent) - wert(alt)) * (faktor || 1);
    const tokens = prozent >= 80 || (prozent >= GESCHAFFT && !(alt >= GESCHAFFT)) ? 1 : 0;
    if (alt == null || prozent > alt) c.medaillen[thema] = prozent;
    s.muenzen += muenzen; s.tokens += tokens;
    return { medaille: medaille(prozent), muenzen, tokens, geschafft: prozent >= GESCHAFFT };
  }
  const campFertig = (s, fach) => L.planThemen(fach).filter((t) => campStand(s, fach.id).medaillen[t.id] >= GESCHAFFT).length;
  function campTruhe(s, fach, heute) {
    const c = hole(s, fach.id);
    if (c.truhe || campFertig(s, fach) < L.planThemen(fach).length) return null;
    c.truhe = heute; s.muenzen += LOHN.truhe; s.tokens += LOHN.truheTokens;
    const hut = !s.besitz.includes("doktorhut");
    if (hut) { s.besitz.push("doktorhut"); L.anziehen(s, "doktorhut"); }
    return { muenzen: LOHN.truhe, tokens: LOHN.truheTokens, hut };
  }
  // Der nächste sinnvolle Schritt: Station für Station, danach die Truhe, die Probe und zuletzt das schwächste Thema
  function campSchritt(s, fach) {
    const c = campStand(s, fach.id), T = L.planThemen(fach);
    for (const th of T) {
      if (c.medaillen[th.id] >= GESCHAFFT) continue;
      if (th.erklaerung && !s.gesehen[fach.id + "/" + th.id] && !c.training[th.id]) return { art: "erklaerung", thema: th.id };
      if (!c.training[th.id]) return { art: "training", thema: th.id };
      return { art: "check", thema: th.id };
    }
    if (!c.truhe) return { art: "truhe" };
    const letzte = (s.proben[fach.id] || []).slice(-1)[0];
    if (!letzte) return { art: "probe" };
    const schwach = T.filter((t) => letzte.themen[t.id] != null && letzte.themen[t.id] < 80).sort((a, b) => letzte.themen[a.id] - letzte.themen[b.id])[0];
    return schwach ? { art: "ueben", thema: schwach.id } : { art: "probe" };
  }
  // Was sitzt schon? Ampel je Fähigkeit aus den letzten Ergebnissen der Karten, die sie üben
  function koennen(s, fach) {
    const liste = [];
    for (const th of fach.themen) for (const k of th.kann || []) {
      const teile = L.fachTeile(fach).filter((t) => t.karte.kann === k.id);
      const geuebt = teile.map((t) => L.teilStand(s, fach.id, t.id)).filter((x) => x.n > 0);
      const wert = geuebt.length ? geuebt.reduce((a, x) => a + Math.min(2, x.box) / 2, 0) / geuebt.length : 0;
      const breit = geuebt.length >= Math.min(2, teile.length); // Grün erst, wenn mehr als eine Aufgabe dazu sitzt
      liste.push({ id: k.id, text: k.text, thema: th.id, geuebt: geuebt.length, von: teile.length, stufe: !geuebt.length ? "offen" : wert >= 0.75 && breit ? "gruen" : wert >= 0.35 ? "gelb" : "rot" });
    }
    return liste;
  }
  // Prüfung nach Bauplan: thema.pruefung = [{ k: Karte, m: Modus, p: Punkte, a: true, wenn auch in der Klassenarbeit }]
  function buildPruefung(fach, opt) {
    const r = L.R((opt.seed >>> 0) || 7), out = [];
    for (const th of L.planThemen(fach)) {
      if (opt.thema && th.id !== opt.thema) continue;
      for (const x of th.pruefung || []) if (opt.thema || x.a) out.push({ teil: x.k, modus: x.m, seed: r.seed(), max: x.p });
    }
    return out;
  }
  // Punkte wie bei einer Lehrkraft: für teilweise Richtiges gibt es einen Teil der Punkte
  function pruefPunkte(r, max) {
    if (r.ok) return max;
    if (r.fast) return Math.floor(max / 2);
    if (r.richtig) return Math.floor((max * r.richtig.filter(Boolean).length) / r.richtig.length);
    return 0;
  }
  // Gespeicherten Camp-Stand bereinigen (für migrate in logic.js)
  function campMigrate(raw) {
    const out = {}; if (!raw || typeof raw !== "object" || Array.isArray(raw)) return out;
    const istObj = (o) => !!o && typeof o === "object" && !Array.isArray(o), id = (k) => /^[a-z0-9-]{1,40}$/i.test(k);
    for (const f of Object.keys(raw)) {
      const x = raw[f]; if (!istObj(x) || !id(f)) continue;
      const o = leer();
      if (L.gueltigesDatum(x.start)) o.start = x.start;
      if (L.gueltigesDatum(x.truhe)) o.truhe = x.truhe;
      if (istObj(x.training)) for (const k of Object.keys(x.training)) if (id(k) && L.gueltigesDatum(x.training[k])) o.training[k] = x.training[k];
      if (istObj(x.medaillen)) for (const k of Object.keys(x.medaillen)) if (id(k) && typeof x.medaillen[k] === "number" && isFinite(x.medaillen[k])) o.medaillen[k] = Math.max(0, Math.min(100, x.medaillen[k]));
      out[f] = o;
    }
    return out;
  }
  Object.assign(L, { bonusFaktor, CAMP_TAGE, CAMP_GESCHAFFT: GESCHAFFT, campStand, campStarten, campTraining, campCheck, campFertig, campTruhe, campSchritt, medaille, koennen, buildPruefung, pruefPunkte, campMigrate });
})(typeof window !== "undefined" ? window : globalThis);
