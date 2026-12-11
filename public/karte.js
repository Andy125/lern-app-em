// Zeichnet die Weltkarte aus public/weltkarte.js als SVG: für Aufgaben (Gebiet markiert oder antippbar)
// und für Erklärungen (bunt und beschriftet). Kontinente 1 bis 7, Meere 11 bis 15.
(function (root) {
  const NAMEN = { 1: "Asien", 2: "Afrika", 3: "Nordamerika", 4: "Südamerika", 5: "Antarktis", 6: "Europa", 7: "Australien", 11: "Pazifik", 12: "Atlantik", 13: "Indischer Ozean", 14: "Nordpolarmeer", 15: "Südpolarmeer" };
  const BUNT = { 1: "#F4C27A", 2: "#E9A15B", 3: "#8FC98B", 4: "#C2DD72", 5: "#FFFFFF", 6: "#B7A8FF", 7: "#F2877A" };
  const WASSER = "#CDE9F5", LAND = "#E9E1CC", MARKIERT = "#F2773A", RICHTIG = "#2FB58F", FALSCH = "#E5566B", GEWAEHLT = "#8C7BEA";
  const enthaelt = (liste, nr) => Array.isArray(liste) && liste.indexOf(nr) >= 0;

  // o: { markiert, tippen, ziele, falsch, richtig, gewaehlt, bunt, beschriftung: [nr], aequator, pole, zusatz }
  function svg(o) {
    const W = root.LN_WELT; if (!W) return "";
    o = o || {};
    const farbe = (nr, normal) => (nr === o.richtig ? RICHTIG : enthaelt(o.falsch, nr) ? FALSCH : nr === o.gewaehlt ? GEWAEHLT : nr === o.markiert ? MARKIERT : normal);
    const tippbar = (nr) => o.tippen && enthaelt(o.ziele, nr);
    const attr = (nr) => (tippbar(nr) ? ` class="gebiet tippbar" data-act="tippen" data-arg="${nr}" role="button" aria-label="Gebiet"` : ` class="gebiet"`);
    let s = `<path d="${W.sphaere}" fill="${WASSER}" stroke="#8fbfd3" stroke-width="1"/>`;
    for (const m of W.wasser) {
      const f = farbe(m.nr, null);
      if (f || tippbar(m.nr)) s += `<path d="${m.d}"${attr(m.nr)} fill="${f || WASSER}" fill-opacity="${f ? 0.75 : 1}"/>`;
    }
    s += `<path d="${W.mittelmeer}" fill="${WASSER}"/>`;
    for (const m of W.land) {
      const f = farbe(m.nr, o.bunt ? BUNT[m.nr] : LAND);
      s += `<path d="${m.d}"${attr(m.nr)} fill="${f}" stroke="#7b7363" stroke-width="0.5" stroke-linejoin="round"/>`;
    }
    if (o.aequator) s += `<path d="${W.aequator}" stroke="#c0392b" stroke-width="1.2" stroke-dasharray="5 4" fill="none" pointer-events="none"/><text x="10" y="${Number(W.aequator.split(" ")[1].split("H")[0]) - 4}" class="karte-text klein" fill="#c0392b">Äquator</text>`;
    if (o.pole) {
      const n = W.orte.nordpol, p = W.orte.suedpol;
      s += `<text x="${n[0]}" y="${n[1] + 12}" text-anchor="middle" class="karte-text klein">Nordpol</text><text x="${p[0]}" y="${p[1] - 4}" text-anchor="middle" class="karte-text klein">Südpol</text>`;
    }
    for (const nr of o.beschriftung || []) {
      const punkte = [W.orte[nr]].concat(nr === 11 ? [W.orte["11b"]] : []);
      for (const p of punkte) s += `<text x="${p[0]}" y="${p[1]}" text-anchor="middle" class="karte-text${nr > 10 ? " meer" : ""}">${NAMEN[nr]}</text>`;
    }
    if (o.zusatz) s += o.zusatz;
    return `<svg viewBox="0 0 ${W.breite} ${W.hoehe}" class="weltkarte" role="img" aria-label="Weltkarte">${s}</svg>`;
  }
  root.LN_KARTE = { svg, NAMEN, ort: (nr) => (root.LN_WELT ? root.LN_WELT.orte[nr] : null) };
})(typeof window !== "undefined" ? window : globalThis);
