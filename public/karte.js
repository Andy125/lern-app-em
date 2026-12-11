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
  // ---------- Europa: Länder 101 bis 154 ----------
  const PALETTE = ["#F4C27A", "#9FD69B", "#B7A8FF", "#F2A07A", "#8FD3E8", "#F7D774"];
  const EUROPA_LAND = "#EDE4CC", EUROPA_ANDERE = "#D8D2C4", EUROPA_MEER = "#CDE9F5";
  const landVon = (nr) => (root.LN_EUROPA ? root.LN_EUROPA.laender.find((l) => l.nr === nr) : null);
  // Ausschnitt um die genannten Länder, mit Rand und mindestens 4:3 breit
  function ausschnitt(nrs) {
    const E = root.LN_EUROPA;
    if (!nrs || !nrs.length) nrs = E.laender.map((l) => l.nr);
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (const nr of nrs) { const l = landVon(nr); if (!l) continue; x0 = Math.min(x0, l.bbox[0]); y0 = Math.min(y0, l.bbox[1]); x1 = Math.max(x1, l.bbox[2]); y1 = Math.max(y1, l.bbox[3]); }
    let w = x1 - x0, h = y1 - y0;
    const rand = Math.max(w, h) * 0.12 + 8;
    x0 -= rand; y0 -= rand; w += 2 * rand; h += 2 * rand;
    if (w < h * 1.15) { const n = h * 1.15; x0 -= (n - w) / 2; w = n; }
    if (h < w * 0.62) { const n = w * 0.62; y0 -= (n - h) / 2; h = n; }
    return [x0, y0, w, h].map((v) => Math.round(v * 10) / 10);
  }
  // o: { ausschnitt: [nr], markiert, tippen, ziele, falsch, richtig, gewaehlt, bunt, namen: [nr], staedte: [nr], stadtNamen: bool }
  function europa(o) {
    const E = root.LN_EUROPA; if (!E) return "";
    o = o || {};
    const vb = ausschnitt(o.ausschnitt);
    const k = vb[2] / E.breite; // Maßstab: Schrift und Kreise wachsen mit dem Ausschnitt mit
    const farbe = (nr, normal) => (nr === o.richtig ? RICHTIG : enthaelt(o.falsch, nr) ? FALSCH : nr === o.gewaehlt ? GEWAEHLT : nr === o.markiert ? MARKIERT : normal);
    const tippbar = (nr) => o.tippen && enthaelt(o.ziele, nr);
    const attr = (nr) => (tippbar(nr) ? ` class="gebiet tippbar" data-act="tippen" data-arg="${nr}" role="button" aria-label="Land"` : ` class="gebiet"`);
    let s = `<rect x="${vb[0] - 50}" y="${vb[1] - 50}" width="${vb[2] + 100}" height="${vb[3] + 100}" fill="${EUROPA_MEER}"/><path d="${E.andere}" fill="${EUROPA_ANDERE}" stroke="#b9b2a2" stroke-width="${0.5 * k}"/>`;
    for (const l of E.laender) s += `<path d="${l.d}"${attr(l.nr)} fill="${farbe(l.nr, o.bunt ? PALETTE[l.farbe % PALETTE.length] : EUROPA_LAND)}" stroke="#7b7363" stroke-width="${0.6 * k}" stroke-linejoin="round"/>`;
    // Kleine Länder: ein Kreis, damit man sie sieht und antippen kann
    for (const l of E.laender) if (l.klein) {
      const f = farbe(l.nr, null);
      const zeigen = f || tippbar(l.nr) || (o.ausschnitt ? enthaelt(o.ausschnitt, l.nr) : o.bunt);
      if (!zeigen) continue;
      const r = Math.max(2.6, 6.5 * k);
      // unsichtbarer größerer Kreis zum Treffen, darüber der sichtbare
      if (tippbar(l.nr)) s += `<circle cx="${l.ort[0]}" cy="${l.ort[1]}" r="${(r * 2.2).toFixed(1)}"${attr(l.nr)} fill="#fff" fill-opacity="0.01"/>`;
      s += `<circle cx="${l.ort[0]}" cy="${l.ort[1]}" r="${r.toFixed(1)}"${attr(l.nr)} fill="${f || (o.bunt ? PALETTE[l.farbe % PALETTE.length] : "#fff")}" stroke="#5f584b" stroke-width="${(0.9 * k).toFixed(2)}"/>`;
    }
    for (const nr of o.staedte || []) { const l = landVon(nr); if (l) s += `<circle cx="${l.hs[0]}" cy="${l.hs[1]}" r="${3.2 * k + 1.2}" fill="#c0392b" stroke="#fff" stroke-width="${1.2 * k}" pointer-events="none"/>` + (o.stadtNamen ? `<text x="${l.hs[0] + 5 * k}" y="${l.hs[1] - 4 * k}" class="karte-text stadt" style="font-size:${(11 * k).toFixed(1)}px;stroke-width:${(3 * k).toFixed(1)}px" pointer-events="none">${l.stadt}</text>` : ""); }
    for (const nr of o.namen || []) { const l = landVon(nr); if (l) s += `<text x="${l.ort[0]}" y="${l.ort[1] + (l.klein ? -12 * k : 4 * k)}" text-anchor="middle" class="karte-text" style="font-size:${(12 * k).toFixed(1)}px;stroke-width:${(3 * k).toFixed(1)}px" pointer-events="none">${l.name}</text>`; }
    return `<svg viewBox="${vb.join(" ")}" class="weltkarte europakarte" role="img" aria-label="Europakarte">${s}</svg>`;
  }
  function karte(o) { return o && o.karte === "europa" ? europa(o) : svg(o); }
  root.LN_KARTE = { svg: karte, welt: svg, europa, ausschnitt, NAMEN, land: landVon, ort: (nr) => (root.LN_WELT ? root.LN_WELT.orte[nr] : null) };
})(typeof window !== "undefined" ? window : globalThis);
