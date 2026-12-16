// Geometrie Klasse 5: Koordinatensystem, Spiegeln an Achse und Punkt, Vierecke, Kreise, Zeichenaufgaben für Papier.
// Ergänzt logic.js um eigene Aufgabenarten. Alle Figuren liegen auf Gitterpunkten (ganze Zahlen), deshalb lässt sich
// jede Lösung genau nachrechnen. Anders als im Abschnitt «Geometrie» in logic.js zählt y hier nach oben, wie im Heft.
// Läuft im Browser und in Node (tools/test-logic.mjs). Wird nach logic.js und vor den Inhalten geladen.
(function (root) {
  "use strict";
  const L = root.LN;
  const LILA = "#4b3fb0", GRUEN = "#0f9c7e", ORANGE = "#e5662a", TEXT = "#2b2550", GRAU = "#a59fc4", ROT = "#d9475c";

  // ---------- Rechnen mit Punkten ----------
  const plus = (a, b) => [a[0] + b[0], a[1] + b[1]];
  const minus = (a, b) => [a[0] - b[0], a[1] - b[1]];
  const mal = (a, k) => [a[0] * k, a[1] * k];
  const skalar = (a, b) => a[0] * b[0] + a[1] * b[1];
  const kreuz = (a, b) => a[0] * b[1] - a[1] * b[0];
  const q2 = (a) => skalar(a, a); // Länge zum Quadrat
  const gleich = (a, b) => a[0] === b[0] && a[1] === b[1];
  const key = (p) => p[0] + "," + p[1];
  const P = (p) => "(" + p[0] + "|" + p[1] + ")"; // Schreibweise wie im Heft: (4|2)
  const punktText = (name, p) => name + P(p);
  const drin = (p, X, Y) => p[0] >= 0 && p[1] >= 0 && p[0] <= X && p[1] <= Y;
  const ggt = (a, b) => (b ? ggt(b, a % b) : Math.abs(a));
  const kuerze = (d) => { const g = ggt(d[0], d[1]) || 1; let k = [d[0] / g, d[1] / g]; if (k[0] < 0 || (k[0] === 0 && k[1] < 0)) k = [-k[0], -k[1]]; return [k[0] || 0, k[1] || 0]; };
  // Spiegelpunkt an der Geraden durch p mit Richtung d
  function spiegelAchse(A, g) {
    const v = minus(A, g.p), t = (2 * skalar(v, g.d)) / q2(g.d);
    return [g.p[0] + t * g.d[0] - v[0], g.p[1] + t * g.d[1] - v[1]];
  }
  const spiegelPunkt = (A, Z) => [2 * Z[0] - A[0], 2 * Z[1] - A[1]];
  const ganz = (p) => p[0] === Math.round(p[0]) && p[1] === Math.round(p[1]);
  const aufGerade = (Q, g) => kreuz(g.d, minus(Q, g.p)) === 0;
  const gitterAuf = (g, X, Y) => { const out = []; for (let x = 0; x <= X; x++) for (let y = 0; y <= Y; y++) if (aufGerade([x, y], g)) out.push([x, y]); return out; };
  const flaeche2 = (pts) => { let s = 0; for (let i = 0; i < pts.length; i++) s += kreuz(pts[i], pts[(i + 1) % pts.length]); return Math.abs(s); };

  // ---------- Vierecke einordnen (nach dem Haus der Vierecke) ----------
  const VIERECKE = ["Quadrat", "Rechteck", "Raute", "Parallelogramm", "Drachenviereck", "Trapez"];
  function namenVon(p) {
    const s = [0, 1, 2, 3].map((i) => minus(p[(i + 1) % 4], p[i]));
    const par = (a, b) => kreuz(a, b) === 0, lang = s.map(q2);
    const trapez = par(s[0], s[2]) || par(s[1], s[3]), pg = par(s[0], s[2]) && par(s[1], s[3]);
    const rechteck = pg && skalar(s[0], s[1]) === 0, raute = pg && lang[0] === lang[1];
    const drachen = (lang[0] === lang[1] && lang[2] === lang[3]) || (lang[1] === lang[2] && lang[3] === lang[0]);
    const hat = { Quadrat: rechteck && raute, Rechteck: rechteck, Raute: raute, Parallelogramm: pg, Drachenviereck: drachen, Trapez: trapez };
    return VIERECKE.filter((n) => hat[n]);
  }
  const genauesterName = (p) => namenVon(p)[0] || "kein besonderes Viereck";
  function konvex(p) { let v = 0; for (let i = 0; i < p.length; i++) { const k = kreuz(minus(p[(i + 1) % p.length], p[i]), minus(p[(i + 2) % p.length], p[(i + 1) % p.length])); if (k === 0) return false; if (v && Math.sign(k) !== v) return false; v = Math.sign(k); } return true; }
  // Ein Viereck der gewünschten Art bei (0|0), gegen den Uhrzeigersinn beschriftet
  function rohViereck(r, art) {
    switch (art) {
      case "Quadrat": { if (r.f() < 0.45) { const a = r.int(2, 5); return [[0, 0], [a, 0], [a, a], [0, a]]; } const u = r.pick([[1, 1], [2, 2], [3, 1], [2, 1], [1, 2], [3, 2]]), v = [-u[1], u[0]]; return [[0, 0], u, plus(u, v), v]; }
      case "Rechteck": { if (r.f() < 0.5) { const a = r.int(2, 7); let b = r.int(1, 5); if (a === b) b++; return [[0, 0], [a, 0], [a, b], [0, b]]; } const m = r.int(1, 4); let n = r.int(1, 3); if (m === n) n++; const u = [m, m], v = [-n, n]; return [[0, 0], u, plus(u, v), v]; }
      case "Raute": { if (r.f() < 0.6) { const a = r.int(1, 4); let b = r.int(1, 4); if (a === b) b = a === 1 ? 3 : a - 1; return [[-a, 0], [0, -b], [a, 0], [0, b]]; } const u = r.pick([[3, 1], [4, 1], [3, 2], [4, 2]]), v = [u[1], u[0]]; return [[0, 0], u, plus(u, v), v]; }
      case "Parallelogramm": { const u = [r.int(3, 6), r.f() < 0.65 ? 0 : 1], v = [r.int(-2, 3), r.int(2, 4)]; return [[0, 0], u, plus(u, v), v]; }
      case "Drachenviereck": { const a = r.int(1, 3); const o = r.int(1, 3); let u = r.int(2, 5); if (u === o) u++; const roh = [[0, -u], [a, 0], [0, o], [-a, 0]]; return r.f() < 0.5 ? roh : roh.map((p) => [-p[1], p[0]]); }
      case "Trapez": { const a = r.int(4, 8), h = r.int(2, 4), l = r.int(-1, 3), re = r.int(0, 3); return [[0, 0], [a, 0], [a - re, h], [l, h]]; }
      default: return [[0, 0], [r.int(3, 6), r.int(-1, 1)], [r.int(3, 6), r.int(3, 5)], [r.int(-1, 1), r.int(2, 4)]];
    }
  }
  function viereck(r, art, X, Y) {
    for (let v = 0; v < 400; v++) {
      const roh = rohViereck(r, art);
      if (!konvex(roh) || genauesterName(roh) !== (art || "kein besonderes Viereck") || flaeche2(roh) < 6) continue;
      const minx = Math.min(...roh.map((p) => p[0])), maxx = Math.max(...roh.map((p) => p[0])), miny = Math.min(...roh.map((p) => p[1])), maxy = Math.max(...roh.map((p) => p[1]));
      if (maxx - minx > X - 1 || maxy - miny > Y - 1) continue;
      const v0 = [r.int(0, X - (maxx - minx)) - minx, r.int(0, Y - (maxy - miny)) - miny];
      return roh.map((p) => plus(p, v0));
    }
    return { Quadrat: [[2, 1], [5, 1], [5, 4], [2, 4]], Rechteck: [[1, 1], [6, 1], [6, 4], [1, 4]], Raute: [[1, 3], [4, 1], [7, 3], [4, 5]], Parallelogramm: [[1, 1], [6, 1], [8, 4], [3, 4]], Drachenviereck: [[4, 0], [6, 4], [4, 6], [2, 4]], Trapez: [[1, 1], [8, 1], [6, 4], [3, 4]] }[art] || [[1, 1], [6, 2], [5, 6], [2, 4]];
  }

  // ---------- Symmetrie einer Figur aus ihren Ecken ----------
  // Symmetrieachsen: Eine Spiegelung bildet die Ecken in umgekehrter Reihenfolge auf sich ab (i wird zu k - i).
  function achsenVon(p) {
    const n = p.length, S = p.reduce(plus, [0, 0]), M = [S[0] / n, S[1] / n], out = [];
    for (let k = 0; k < n; k++) {
      let d = null, ok = true;
      for (let i = 0; i < n && ok; i++) { const j = (((k - i) % n) + n) % n; if (!gleich(p[i], p[j])) d = d || [-(p[i][1] - p[j][1]), p[i][0] - p[j][0]]; }
      if (!d) continue;
      for (let i = 0; i < n && ok; i++) {
        const j = (((k - i) % n) + n) % n, diff = minus(p[i], p[j]), m2 = plus(p[i], p[j]); // m2 = doppelte Mitte
        if (skalar(diff, d) !== 0 || kreuz(d, [m2[0] * n - 2 * S[0], m2[1] * n - 2 * S[1]]) !== 0) ok = false;
      }
      if (ok) { const dk = kuerze(d); if (!out.some((a) => gleich(a.d, dk))) out.push({ p: M, d: dk }); }
    }
    return out;
  }
  function zentrumVon(p) {
    const n = p.length; if (n % 2) return null;
    const S2 = plus(p[0], p[n / 2]); // doppeltes Zentrum
    for (let i = 0; i < n; i++) if (!gleich(plus(p[i], p[(i + n / 2) % n]), S2)) return null;
    return [S2[0] / 2, S2[1] / 2];
  }
  // Feste Figuren auf Gitterpunkten, Name nur für die Erklärung
  const FIGUREN = [
    { name: "das Quadrat", p: [[0, 0], [4, 0], [4, 4], [0, 4]] },
    { name: "das Rechteck", p: [[0, 0], [6, 0], [6, 4], [0, 4]] },
    { name: "das lange Rechteck", p: [[0, 0], [8, 0], [8, 2], [0, 2]] },
    { name: "die Raute", p: [[0, 2], [4, 0], [8, 2], [4, 4]] },
    { name: "die hohe Raute", p: [[0, 3], [2, 0], [4, 3], [2, 6]] },
    { name: "der Drachen", p: [[2, 0], [4, 4], [2, 6], [0, 4]] },
    { name: "das Parallelogramm", p: [[0, 0], [6, 0], [8, 4], [2, 4]] },
    { name: "das schräge Parallelogramm", p: [[2, 0], [8, 0], [6, 4], [0, 4]] },
    { name: "das symmetrische Trapez", p: [[0, 0], [8, 0], [6, 4], [2, 4]] },
    { name: "das schiefe Trapez", p: [[0, 0], [8, 0], [5, 4], [1, 4]] },
    { name: "das gleichschenklige Dreieck", p: [[0, 0], [6, 0], [3, 5]] },
    { name: "das schiefe Dreieck", p: [[0, 0], [7, 1], [2, 5]] },
    { name: "der Pfeil", p: [[2, 0], [4, 0], [4, 3], [6, 3], [3, 6], [0, 3], [2, 3]] },
    { name: "das Kreuz", p: [[2, 0], [4, 0], [4, 2], [6, 2], [6, 4], [4, 4], [4, 6], [2, 6], [2, 4], [0, 4], [0, 2], [2, 2]] },
    { name: "der Stern", p: [[3, 0], [4, 2], [6, 3], [4, 4], [3, 6], [2, 4], [0, 3], [2, 2]] },
    { name: "das I", p: [[0, 0], [4, 0], [4, 1], [3, 1], [3, 5], [4, 5], [4, 6], [0, 6], [0, 5], [1, 5], [1, 1], [0, 1]] },
    { name: "das Z", p: [[2, 0], [7, 0], [7, 2], [5, 2], [5, 6], [0, 6], [0, 4], [2, 4]] },
    { name: "das T", p: [[2, 0], [4, 0], [4, 4], [6, 4], [6, 6], [0, 6], [0, 4], [2, 4]] },
    { name: "das L", p: [[0, 0], [5, 0], [5, 2], [2, 2], [2, 6], [0, 6]] },
    { name: "das Windrad", p: [[3, 3], [3, 0], [5, 2], [3, 3], [6, 3], [4, 5], [3, 3], [3, 6], [1, 4], [3, 3], [0, 3], [2, 1]] },
  ];
  const FIG_INFO = FIGUREN.map((f) => Object.assign({}, f, { achsen: achsenVon(f.p), z: zentrumVon(f.p) }));
  // Figur ins Gitter schieben, manchmal um 90° drehen, damit sie nicht immer gleich aussieht
  function setzeFigur(r, f, X, Y) {
    let p = f.p.map((q) => q.slice());
    const breite = Math.max(...p.map((q) => q[0])) - Math.min(...p.map((q) => q[0]));
    if (r.f() < 0.5 && breite <= Y - 1) p = p.map((q) => [-q[1], q[0]]);
    const mx = Math.min(...p.map((q) => q[0])), my = Math.min(...p.map((q) => q[1]));
    p = p.map((q) => [q[0] - mx, q[1] - my]);
    const b = Math.max(...p.map((q) => q[0])), h = Math.max(...p.map((q) => q[1]));
    const v = [r.int(1, Math.max(1, X - 1 - b)), r.int(1, Math.max(1, Y - 1 - h))];
    return p.map((q) => plus(q, v));
  }

  // ---------- Zeichnen: Koordinatensystem oder Karopapier, y nach oben ----------
  const K = 30;
  const rand = (g) => (g.achsen ? { l: 34, o: 26, r: 28, u: 32 } : { l: 14, o: 14, r: 14, u: 14 });
  function masse(g) { const m = rand(g); return { W: m.l + g.X * K + m.r, H: m.o + g.Y * K + m.u, px: (x) => m.l + x * K, py: (y) => m.o + (g.Y - y) * K, l: m.l, o: m.o }; }
  const z2 = (v) => Math.round(v * 100) / 100;
  // Gerade auf das Zeichenfeld zuschneiden
  function schneide(g, p, d, luft) {
    let lo = -1e9, hi = 1e9; const gr = [[-luft, g.X + luft], [-luft, g.Y + luft]];
    for (let i = 0; i < 2; i++) { if (!d[i]) { if (p[i] < gr[i][0] || p[i] > gr[i][1]) return null; continue; } let a = (gr[i][0] - p[i]) / d[i], b = (gr[i][1] - p[i]) / d[i]; if (a > b) { const h = a; a = b; b = h; } lo = Math.max(lo, a); hi = Math.min(hi, b); }
    return lo < hi ? [plus(p, mal(d, lo)), plus(p, mal(d, hi))] : null;
  }
  const FONT = 'font-family="Sora, system-ui, sans-serif"';
  function zeichne(g, els, opt) {
    const M = masse(g), x = (v) => z2(M.px(v)), y = (v) => z2(M.py(v));
    let s = `<svg viewBox="0 0 ${M.W} ${M.H}" role="img" aria-label="${g.achsen ? "Koordinatensystem" : "Zeichnung auf Karopapier"}"${opt && opt.attr ? " " + opt.attr : ""}><rect width="${M.W}" height="${M.H}" fill="#fffdf8"/>`;
    for (let i = 0; i <= g.X; i++) s += `<line x1="${x(i)}" y1="${y(g.Y)}" x2="${x(i)}" y2="${y(0)}" stroke="#ddd6f2" stroke-width="1"/>`;
    for (let i = 0; i <= g.Y; i++) s += `<line x1="${x(0)}" y1="${y(i)}" x2="${x(g.X)}" y2="${y(i)}" stroke="#ddd6f2" stroke-width="1"/>`;
    if (g.achsen) {
      const ax = x(g.X) + 14, ay = y(g.Y) - 14;
      s += `<path d="M${x(0)} ${y(0)} L${ax} ${y(0)} M${x(0)} ${y(0)} L${x(0)} ${ay}" stroke="${TEXT}" stroke-width="2.4" fill="none"/><path d="M${ax + 8} ${y(0)} l-11 -5 v10 Z M${x(0)} ${ay - 8} l-5 11 h10 Z" fill="${TEXT}"/>`;
      for (let i = 1; i <= g.X; i++) s += `<path d="M${x(i)} ${y(0) - 4} v8" stroke="${TEXT}" stroke-width="2"/><text x="${x(i)}" y="${y(0) + 20}" text-anchor="middle" font-size="14" fill="${TEXT}" ${FONT}>${i}</text>`;
      for (let i = 1; i <= g.Y; i++) s += `<path d="M${x(0) - 4} ${y(i)} h8" stroke="${TEXT}" stroke-width="2"/><text x="${x(0) - 10}" y="${y(i) + 5}" text-anchor="end" font-size="14" fill="${TEXT}" ${FONT}>${i}</text>`;
      s += `<text x="${x(0) - 10}" y="${y(0) + 20}" text-anchor="middle" font-size="14" fill="${TEXT}" ${FONT}>0</text><text x="${ax + 2}" y="${y(0) - 10}" font-size="16" font-style="italic" font-weight="700" fill="${TEXT}" ${FONT}>x</text><text x="${x(0) + 11}" y="${ay + 2}" font-size="16" font-style="italic" font-weight="700" fill="${TEXT}" ${FONT}>y</text>`;
    }
    const txt = (px0, py0, t, f, gr, kursiv) => `<text x="${z2(px0)}" y="${z2(py0)}" text-anchor="middle" font-size="${gr || 17}" font-weight="700"${kursiv ? ' font-style="italic"' : ""} fill="${f}" stroke="#fffdf8" stroke-width="4" paint-order="stroke" ${FONT}>${t}</text>`;
    for (const e of els.filter(Boolean)) {
      const f = e.farbe || TEXT, dash = e.strich ? ' stroke-dasharray="7 6"' : "";
      if (e.t === "poly") s += `<path d="${e.p.map((q, i) => (i ? "L" : "M") + x(q[0]) + " " + y(q[1])).join(" ")}${e.offen ? "" : " Z"}" fill="${e.offen ? "none" : f}" fill-opacity=".16" stroke="${f}" stroke-width="${e.dick || 3}" stroke-linejoin="round"${dash}/>`;
      else if (e.t === "strecke") s += `<line x1="${x(e.a[0])}" y1="${y(e.a[1])}" x2="${x(e.b[0])}" y2="${y(e.b[1])}" stroke="${f}" stroke-width="${e.dick || 3}" stroke-linecap="round"${dash}/>` + (e.name ? txt((M.px(e.a[0]) + M.px(e.b[0])) / 2 + (e.dx || 0), (M.py(e.a[1]) + M.py(e.b[1])) / 2 + (e.dy == null ? -8 : e.dy), e.name, f, e.gr || 15) : "");
      else if (e.t === "gerade") {
        const c = schneide(g, e.p, e.d, 0.35); if (!c) continue;
        s += `<line x1="${x(c[0][0])}" y1="${y(c[0][1])}" x2="${x(c[1][0])}" y2="${y(c[1][1])}" stroke="${f}" stroke-width="${e.dick || 3}" stroke-linecap="round"${dash}/>`;
        if (e.name) { const E = e.anfang ? c[0] : c[1], I = e.anfang ? c[1] : c[0], v = minus(I, E), l = Math.sqrt(q2(v)), n = [-v[1] / l, v[0] / l]; const seite = e.seite || 1; let q = plus(plus(E, mal(v, 0.75 / l)), mal(n, 0.5 * seite)); q = [Math.max(0.3, Math.min(g.X - 0.3, q[0])), Math.max(0.3, Math.min(g.Y - 0.2, q[1]))]; s += txt(M.px(q[0]), M.py(q[1]) + 6, e.name, f, 19, true); }
      } else if (e.t === "kreis") s += `<circle cx="${x(e.m[0])}" cy="${y(e.m[1])}" r="${z2(e.r * K)}" fill="${e.leer ? "none" : f}" fill-opacity=".08" stroke="${f}" stroke-width="${e.dick || 3}"${dash}/>`;
      else if (e.t === "text") s += txt(M.px(e.p[0]), M.py(e.p[1]) + 5, e.text, f, e.gr || 15);
      else if (e.t === "winkel") { // rechter Winkel an S zwischen den Richtungen u und v
        const lu = Math.sqrt(q2(e.u)), lv = Math.sqrt(q2(e.v)), a = mal(e.u, 0.5 / lu), b = mal(e.v, 0.5 / lv), A = plus(e.s, a), B = plus(e.s, b), C = plus(A, b), m = plus(e.s, mal(plus(a, b), 0.5));
        s += `<path d="M${x(A[0])} ${y(A[1])} L${x(C[0])} ${y(C[1])} L${x(B[0])} ${y(B[1])}" fill="none" stroke="${f}" stroke-width="2.4"/><circle cx="${x(m[0])}" cy="${y(m[1])}" r="2.4" fill="${f}"/>`;
      } else if (e.t === "geodreieck") { // lange Kante durch s in Richtung u, Spitze auf der Seite n; mit Mittellinie und Hilfslinien
        const G = e.g || 4, lu = Math.sqrt(q2(e.u)), u = mal(e.u, 1 / lu), n = e.um ? [u[1], -u[0]] : [-u[1], u[0]], an = (a, b) => plus(e.s, plus(mal(u, a), mal(n, b))), pt = (q) => x(q[0]) + " " + y(q[1]);
        s += `<path d="M${pt(an(-G, 0))} L${pt(an(G, 0))} L${pt(an(0, G))} Z" fill="#9ad8ff" fill-opacity=".35" stroke="#2a6fdb" stroke-width="2"/><path d="M${pt(an(0, 0))} L${pt(an(0, G))}" stroke="#2a6fdb" stroke-width="2.4"/>`;
        for (let i = 1; i < G - 0.5; i++) s += `<path d="M${pt(an(-Math.min(1.6, G - i - 0.4), i))} L${pt(an(Math.min(1.6, G - i - 0.4), i))}" stroke="#2a6fdb" stroke-width="1.2"/>`;
        for (let i = -G + 0.5; i < G; i += 0.5) s += `<path d="M${pt(an(i, 0))} L${pt(an(i, i % 1 ? 0.15 : 0.26))}" stroke="#2a6fdb" stroke-width="1.3"/>`;
      } else if (e.t === "punkt") {
        const cx = M.px(e.p[0]), cy = M.py(e.p[1]);
        if (e.ring) s += `<circle cx="${z2(cx)}" cy="${z2(cy)}" r="11" fill="${f}" fill-opacity=".2" stroke="${f}" stroke-width="2"/>`;
        s += `<path d="M${z2(cx - 5.5)} ${z2(cy - 5.5)} L${z2(cx + 5.5)} ${z2(cy + 5.5)} M${z2(cx - 5.5)} ${z2(cy + 5.5)} L${z2(cx + 5.5)} ${z2(cy - 5.5)}" stroke="${f}" stroke-width="3" stroke-linecap="round"/>`;
        if (e.name) { const w = e.weg || [0.7, 0.7], l = Math.sqrt(q2(w)) || 1; let lx = cx + (w[0] / l) * 19, ly = cy - (w[1] / l) * 19 + 6; lx = Math.max(M.px(0) + 10, Math.min(M.W - 12, lx)); ly = Math.max(15, Math.min(M.py(0) - 5, ly)); s += txt(lx, ly, e.name, f); }
      }
    }
    return s + "</svg>";
  }
  // Ecken mit Namen, die Beschriftung zeigt von der Mitte der Figur nach außen
  function ecken(p, namen, farbe) { const m = mal(p.reduce(plus, [0, 0]), 1 / p.length); return p.map((q, i) => ({ t: "punkt", p: q, name: namen[i], farbe, weg: minus(q, m) })); }
  const STRICHE = (n, i) => n + "'".repeat(i || 1);

  // ---------- Bausteine für Spiegel-Aufgaben ----------
  const NAMEN = ["A", "B", "C", "D"];
  function achsenGerade(r, richtung, X, Y) {
    const art = richtung === "diagonal" ? r.pick(["hoch", "runter"]) : richtung === "achsen" ? r.pick(["senk", "waag"]) : r.pick(["senk", "waag", "hoch", "runter"]);
    if (art === "senk") return { p: [r.int(4, X - 4), 0], d: [0, 1], text: "senkrecht" };
    if (art === "waag") return { p: [0, r.int(3, Y - 3)], d: [1, 0], text: "waagerecht" };
    if (art === "hoch") { const c = r.int(-2, 2); return { p: c >= 0 ? [0, c] : [-c, 0], d: [1, 1], text: "schräg" }; }
    const s = r.int(Y - 2, Y + 2); return { p: s <= Y ? [0, s] : [s - Y, Y], d: [1, -1], text: "schräg" };
  }
  // Zufälliges Vieleck mit n Ecken, alle Bilder müssen im Gitter liegen
  function vieleck(r, n, X, Y, bild, frei) {
    for (let v = 0; v < 3000; v++) {
      const p = []; const mx = r.int(1, X - 1), my = r.int(1, Y - 1);
      for (let i = 0; i < n; i++) p.push([mx + r.int(-3, 3), my + r.int(-3, 3)]);
      if (!p.every((q) => drin(q, X, Y))) continue;
      let pp = p;
      if (n > 2) { const c = mal(p.reduce(plus, [0, 0]), 1 / n); pp = p.slice().sort((a, b) => Math.atan2(a[1] - c[1], a[0] - c[0]) - Math.atan2(b[1] - c[1], b[0] - c[0])); if (!konvex(pp) || flaeche2(pp) < (n === 3 ? 6 : 8)) continue; }
      if (pp.some((a, i) => pp.some((b, j) => i < j && q2(minus(a, b)) < 4))) continue;
      const q = pp.map(bild);
      if (!q.every((z) => ganz(z) && drin(z, X, Y)) || !frei(pp, q) || q.some((z, i) => pp.some((w, j) => i !== j && gleich(z, w)))) continue; // nie zwei Buchstaben an derselben Stelle
      return { p: pp, q };
    }
    return null;
  }
  const treppeText = (A, g) => {
    if (g.d[0] === 0) { const n = Math.abs(A[0] - g.p[0]); return `${n} Kästchen bis zur Achse, also ${n} auf der anderen Seite`; }
    if (g.d[1] === 0) { const n = Math.abs(A[1] - g.p[1]); return `${n} Kästchen bis zur Achse, also ${n} auf der anderen Seite`; }
    return "quer über die Kästchen, immer im rechten Winkel zur Achse";
  };
  const achsName = (g) => (g.d[0] === 0 ? "x = " + g.p[0] : g.d[1] === 0 ? "y = " + g.p[1] : "schräg");
  function spiegelDaten(r, k, n, X, Y) {
    if (k.art === "punkt") {
      for (let v = 0; v < 60; v++) {
        const Z = [r.int(4, X - 4), r.int(3, Y - 3)];
        const x = vieleck(r, n, X, Y, (q) => spiegelPunkt(q, Z), (p) => p.every((q) => !gleich(q, Z) && q2(minus(q, Z)) >= 2));
        if (x) return Object.assign(x, { Z });
      }
      return { Z: [5, 4], p: [[1, 1], [4, 2], [2, 4]].slice(0, n), q: [[9, 7], [6, 6], [8, 4]].slice(0, n) };
    }
    for (let v = 0; v < 60; v++) {
      const g = achsenGerade(r, k.richtung, X, Y);
      const seite = (q) => kreuz(g.d, minus(q, g.p));
      const x = vieleck(r, n, X, Y, (q) => spiegelAchse(q, g), (p) => { const s = p.map(seite); return s.filter((z) => z === 0).length <= (n > 2 && k.beruehrt ? 1 : 0) && (s.every((z) => z >= 0) || s.every((z) => z <= 0)); });
      if (x) return Object.assign(x, { g });
    }
    const g = { p: [5, 0], d: [0, 1], text: "senkrecht" }; const p = [[1, 1], [4, 2], [2, 5]].slice(0, n); return { g, p, q: p.map((z) => spiegelAchse(z, g)) };
  }
  // Das «g» steht an dem Ende der Geraden, an dem keine Ecke im Weg ist
  const achsFrei = (S) => { const c = schneide({ X: 12, Y: 9 }, S.g.p, S.g.d, 0), nah = (E) => Math.min(...S.p.concat(S.q).map((q) => q2(minus(q, E)))); return !!c && nah(c[1]) < 6 && nah(c[0]) > nah(c[1]); };
  const achsEl = (S) => (S.g ? { t: "gerade", p: S.g.p, d: S.g.d, name: "g", farbe: ORANGE, anfang: achsFrei(S) } : { t: "punkt", p: S.Z, name: "Z", farbe: ORANGE, ring: true, weg: [1, -0.6] });
  const hilfslinien = (p, q) => p.map((a, i) => ({ t: "strecke", a, b: q[i], farbe: GRAU, strich: true, dick: 1.8 }));
  const figEl = (p, namen, farbe) => (p.length > 2 ? [{ t: "poly", p, farbe }] : p.length === 2 ? [{ t: "strecke", a: p[0], b: p[1], farbe }] : []).concat(ecken(p, namen, farbe).map((e) => (p.length === 1 ? Object.assign(e, { weg: [0.7, 0.7] }) : e)));

  // ---------- Aufgabenarten ----------
  const MODI = {
    punkt: ["punkt-wahl", "punkt-setzen", "punkt-lesen"],
    punkte: ["punkte-setzen"],
    achsenlaenge: ["achsenlaenge"],
    lot: ["gerade-setzen"],
    folge: ["folge-wahl"],
    spiegeln: ["spiegel-eins", "spiegel-figur"],
    spiegelfehler: ["spiegel-fehler"],
    achsen: ["achse-wahl", "achsen-zaehlen", "achse-setzen"],
    symart: ["symart-wahl"],
    zentrum: ["zentrum-setzen", "zentrum-lesen"],
    viereck: ["viereck-wahl", "viereck-namen"],
    ergaenze: ["ergaenze-setzen"],
    kreisname: ["kreisname-wahl"],
    kreislage: ["kreislage-bild", "kreislage-kopf"],
    kreiszeichnen: ["kreis-setzen"],
    kreisrechnen: ["kreis-rechnen"],
    papier: ["papier"],
  };
  const gitter = (t, o) => Object.assign(t, { art: "gitter" }, o);
  const cm = (v) => String(v).replace(".", ",") + " cm";

  const BAU = {
    // ----- Koordinatensystem -----
    "punkt-wahl": (t, k, r) => {
      const X = 9, Y = 7; let p; do { p = [r.int(0, X), r.int(0, Y)]; } while (p[0] === p[1] || p[0] + p[1] < 2 || p[1] > X || p[0] > 8);
      const kand = [[p[1], p[0]], [p[0] + 1, p[1]], [p[0], p[1] + 1], [Math.max(0, p[0] - 1), p[1]], [p[1], p[0] + 1]].filter((q, i, a) => !gleich(q, p) && a.findIndex((z) => gleich(z, q)) === i);
      const opts = [p, kand[0]].concat(r.sample(kand.slice(1), 2)).map(P);
      Object.assign(t, { art: "wahl", frage: "Welche Koordinaten hat der Punkt P?", text: "", optionen: r.shuffle(opts), loesung: P(p), geo: { p } });
      t.bild = zeichne({ X, Y, achsen: true }, [{ t: "punkt", p, name: "P", farbe: ORANGE }]);
      t.tipp = "Erst nach rechts (x), dann nach oben (y). Eselsbrücke: Erst ins Haus gehen, dann die Treppe hoch.";
      t.erklaerung = `Vom Ursprung ${p[0]} nach rechts und ${p[1]} nach oben: P${P(p)}. Die x-Koordinate steht immer zuerst.`;
    },
    "punkt-lesen": (t, k, r) => {
      const X = 10, Y = 8; let p; do { p = [r.int(0, X), r.int(0, Y)]; } while (p[0] === p[1]);
      Object.assign(t, { art: "koord", frage: "Lies die Koordinaten von P ab.", text: "", loesung: p, name: "P", geo: { p } });
      t.bild = zeichne({ X, Y, achsen: true }, [{ t: "punkt", p, name: "P", farbe: ORANGE }]);
      t.tipp = "Die erste Zahl ist x: so viele nach rechts. Die zweite ist y: so viele nach oben.";
      t.erklaerung = `${p[0]} nach rechts, ${p[1]} nach oben: P${P(p)}.` + (p[0] === 0 ? " Weil x = 0 ist, liegt P auf der y-Achse." : p[1] === 0 ? " Weil y = 0 ist, liegt P auf der x-Achse." : "");
    },
    "punkt-setzen": (t, k, r) => {
      const X = 10, Y = 8; let p; do { p = [r.int(0, X), r.int(0, Y)]; } while (p[0] === p[1]);
      gitter(t, { frage: `Trage den Punkt P${P(p)} ein.`, text: "", g: { X, Y, achsen: true }, basis: [], schritte: [{ name: "P", erlaubt: [key(p)] }], loesung: [p], verbinde: "", hinw: "koord", extra: [{ t: "strecke", a: [0, 0], b: [p[0], 0], farbe: GRUEN, strich: true }, { t: "strecke", a: [p[0], 0], b: p, farbe: GRUEN, strich: true }] });
      t.tipp = "Starte bei 0. Die erste Zahl sagt, wie weit du nach rechts gehst, die zweite, wie weit nach oben.";
      t.erklaerung = `P${P(p)} heißt: ${p[0]} nach rechts und ${p[1]} nach oben.`;
    },
    "punkte-setzen": (t, k, r) => {
      const X = 10, Y = 8, art = r.pick(["Quadrat", "Rechteck", "Raute", "Parallelogramm", "Drachenviereck", "Trapez"]);
      const p = viereck(r, art, X, Y);
      gitter(t, { frage: "Trage die Punkte der Reihe nach ein.", text: p.map((q, i) => punktText(NAMEN[i], q)).join(", "), g: { X, Y, achsen: true }, basis: [], schritte: p.map((q, i) => ({ name: NAMEN[i], erlaubt: [key(q)] })), loesung: p, verbinde: "poly", hinw: "koord", extra: [], geo: { art } });
      t.tipp = "Tippe A, dann B, C und D. Erst nach rechts, dann nach oben. Ein Tipp auf einen Punkt nimmt ihn wieder weg.";
      t.erklaerung = `Verbunden ergibt das ${{ Quadrat: "ein Quadrat", Rechteck: "ein Rechteck", Raute: "eine Raute", Parallelogramm: "ein Parallelogramm", Drachenviereck: "ein Drachenviereck", Trapez: "ein Trapez" }[art]}.`;
    },
    achsenlaenge: (t, k, r) => {
      let p, mx, my; do { p = [0, 1, 2].map(() => [r.int(0, 12), r.int(0, 12)]); mx = Math.max(...p.map((q) => q[0])); my = Math.max(...p.map((q) => q[1])); } while (mx === my || mx < 5 || my < 5 || p.some((a, i) => p.some((b, j) => i < j && gleich(a, b))));
      const x = r.f() < 0.5;
      Object.assign(t, { art: "zahl", frage: `Wie weit muss die ${x ? "x" : "y"}-Achse mindestens gehen?`, text: "Du sollst diese Punkte eintragen: " + p.map((q, i) => punktText(NAMEN[i], q)).join(", "), loesung: x ? mx : my, einheit: "", toleranz: 0, geo: { p, achse: x ? 0 : 1 } });
      t.tipp = `Für die ${x ? "x-Achse zählt die erste" : "y-Achse zählt die zweite"} Zahl in jeder Klammer. Such die größte.`;
      t.erklaerung = `Die größte ${x ? "x" : "y"}-Koordinate ist ${x ? mx : my}. Mindestens bis dahin muss die Achse gehen. In der Arbeit: vor dem Zeichnen immer erst die größten Zahlen suchen, dann passt alles aufs Blatt.`;
    },
    // ----- Geraden -----
    "gerade-setzen": (t, k, r) => {
      const X = 12, Y = 9, D0 = k.schraeg ? [[2, 1], [1, 2], [2, -1], [1, -2], [3, 1], [3, -1], [1, 3], [1, -3]] : [[1, 0], [0, 1], [1, 1], [1, -1], [2, 1], [1, 2], [2, -1]];
      const lage = k.lage === "gemischt" ? r.pick(["senkrecht", "parallel"]) : k.lage;
      for (let v = 0; v < 2000; v++) {
        const d = r.pick(D0), A = [r.int(2, X - 2), r.int(2, Y - 2)], Q = [r.int(2, X - 2), r.int(2, Y - 2)], g = { p: A, d };
        const ab = Math.abs(kreuz(d, minus(Q, A))) / Math.sqrt(q2(d)); if (ab < 1.9 || ab > 5) continue;
        const z = { p: Q, d: lage === "parallel" ? d : [-d[1], d[0]] };
        const punkte = gitterAuf(z, X, Y).filter((q) => !gleich(q, Q)); if (punkte.length < 2) continue;
        if (gitterAuf(g, X, Y).length < 3) continue;
        const fern = punkte.slice().sort((a, b) => q2(minus(b, Q)) - q2(minus(a, Q)))[0];
        const els = [{ t: "gerade", p: A, d, name: "g", farbe: LILA }, { t: "punkt", p: Q, name: "P", farbe: ORANGE, ring: true, weg: [0.9, 0.6] }];
        const extra = [{ t: "gerade", p: Q, d: z.d, name: "h", farbe: GRUEN }];
        if (lage === "senkrecht") { const s = skalar(minus(Q, A), d) / q2(d), S = plus(A, mal(d, s)); if (drin(S, X, Y)) extra.push({ t: "winkel", s: S, u: d, v: minus(Q, S), farbe: ORANGE }); }
        const tr = (w) => `${Math.abs(w[0])} zur Seite und ${Math.abs(w[1])} ${w[1] === 0 ? "nach oben" : (w[0] || 1) * w[1] > 0 ? "nach oben" : "nach unten"}`;
        gitter(t, { frage: lage === "parallel" ? "Zeichne die Gerade h durch P, parallel zu g. Tippe einen zweiten Punkt von h an." : "Zeichne die Gerade h durch P, senkrecht zu g. Tippe einen zweiten Punkt von h an.", text: "", g: { X, Y, achsen: false }, basis: els, schritte: [{ name: "", erlaubt: punkte.map(key) }], loesung: [fern], verbinde: "gerade", von: Q, hinw: lage, extra, geo: { g, Q, lage } });
        const schief = d[0] !== 0 && d[1] !== 0;
        t.tipp = lage === "parallel" ? "Parallele Geraden machen genau dieselbe Kästchen-Treppe. Zähl bei g: wie viele zur Seite, wie viele hoch oder runter?" : schief ? "Zähl die Kästchen-Treppe von g. Bei der Senkrechten tauschst du die beiden Zahlen und drehst eine Richtung um." : "g läuft genau auf den Kästchen-Linien. Die Senkrechte auch, nur in die andere Richtung.";
        const dd = d[0] < 0 ? mal(d, -1) : d, zz = z.d[0] < 0 ? mal(z.d, -1) : z.d;
        t.erklaerung = !schief ? `g läuft auf den Kästchen-Linien. ${lage === "parallel" ? "Die Parallele läuft genauso." : "Die Senkrechte läuft quer dazu."} Auf Papier nimmst du das Geodreieck.` : lage === "parallel" ? `g geht immer ${tr(dd)}. Von P aus machst du genau dieselben Schritte.` : `g geht immer ${tr(dd)}. Die Senkrechte geht ${tr(zz)}: Zahlen getauscht, eine Richtung umgedreht.`;
        return;
      }
    },
    "folge-wahl": (t, k, r) => {
      const namen = r.shuffle(["g", "h", "k", "m"]), n = r.int(2, 3), z = []; let s = 0;
      for (let i = 0; i < n; i++) { const senk = r.f() < 0.55; if (senk) s++; z.push(`${namen[i]} ${senk ? "⊥" : "∥"} ${namen[i + 1]}`); }
      const a = namen[0], b = namen[n], par = s % 2 === 0;
      Object.assign(t, { art: "wahl", frage: `Wie liegen ${a} und ${b} zueinander?`, text: "Es gilt: " + z.join(" und "), optionen: [`${a} ∥ ${b} (parallel)`, `${a} ⊥ ${b} (senkrecht)`], loesung: par ? `${a} ∥ ${b} (parallel)` : `${a} ⊥ ${b} (senkrecht)`, geo: { z } });
      t.tipp = "Mach eine Skizze: Zeichne die Geraden eine nach der anderen. Jedes ⊥ ist eine Vierteldrehung.";
      t.erklaerung = `Trick: Zähl die ⊥. Hier ${s === 1 ? "ist es eins" : s === 0 ? "ist keins dabei" : `sind es ${s}`}. Gerade Anzahl heißt parallel, ungerade heißt senkrecht. Also ${a} ${par ? "∥" : "⊥"} ${b}.`;
    },
    // ----- Spiegeln -----
    "spiegel-eins": (t, k, r) => {
      const X = 12, Y = 9, S = spiegelDaten(r, k, 1, X, Y), p = S.p[0], q = S.q[0];
      gitter(t, { frage: k.art === "punkt" ? "Spiegele den Punkt A am Punkt Z." : "Spiegele den Punkt A an der Geraden g.", text: "", g: { X, Y, achsen: true }, basis: [achsEl(S), { t: "punkt", p, name: "A", farbe: LILA }], schritte: [{ name: "A'", erlaubt: [key(q)] }], loesung: [q], verbinde: "", hinw: k.art === "punkt" ? "zentrum" : "achse", extra: hilfslinien(S.p, S.q), geo: { p: S.p, g: S.g, Z: S.Z } });
      spiegelTexte(t, k, S, ["A"]);
    },
    "spiegel-figur": (t, k, r) => {
      const X = 12, Y = 9, n = k.ecken || 3, S = spiegelDaten(r, k, n, X, Y), namen = NAMEN.slice(0, n);
      gitter(t, { frage: k.art === "punkt" ? `Spiegele das ${n === 3 ? "Dreieck" : "Viereck"} am Punkt Z.` : `Spiegele das ${n === 3 ? "Dreieck" : "Viereck"} an der Geraden g.`, text: "", g: { X, Y, achsen: true }, basis: [achsEl(S)].concat(figEl(S.p, namen, LILA)), schritte: S.q.map((q, i) => ({ name: STRICHE(namen[i]), erlaubt: [key(q)] })), loesung: S.q, verbinde: "poly", hinw: k.art === "punkt" ? "zentrum" : "achse", extra: hilfslinien(S.p, S.q), geo: { p: S.p, g: S.g, Z: S.Z } });
      spiegelTexte(t, k, S, namen);
    },
    "spiegel-fehler": (t, k, r) => {
      const X = 12, Y = 9, S = spiegelDaten(r, k, 3, X, Y), namen = NAMEN.slice(0, 3);
      const alles = r.f() < 0.25; let i = r.int(0, 2), q = S.q.map((z) => z.slice());
      if (!alles) for (let v = 0; v < 200; v++) { const z = plus(S.q[i], r.pick([[1, 0], [-1, 0], [0, 1], [0, -1], [2, 0], [-2, 0], [0, 2], [0, -2], [1, 1], [-1, -1]])); const neu = S.q.map((w, j) => (j === i ? z : w)); if (drin(z, X, Y) && !S.p.some((w) => gleich(w, z)) && konvex(neu) && flaeche2(neu) >= 4 && !(S.Z && gleich(z, S.Z))) { q = neu; break; } }
      const falsch = q.findIndex((z, j) => !gleich(z, S.q[j]));
      const opts = namen.map((n) => n + "' ist falsch").concat(["Alles ist richtig"]);
      Object.assign(t, { art: "wahl", frage: k.art === "punkt" ? "Jemand hat das Dreieck an Z gespiegelt. Stimmt alles?" : "Jemand hat das Dreieck an g gespiegelt. Stimmt alles?", text: "", optionen: opts, loesung: falsch < 0 ? opts[3] : opts[falsch], geo: { p: S.p, q, g: S.g, Z: S.Z } });
      t.bild = zeichne({ X, Y, achsen: true }, [achsEl(S)].concat(figEl(S.p, namen, LILA), figEl(q, namen.map((n) => n + "'"), GRUEN)));
      t.tipp = k.art === "punkt" ? "Prüf jeden Punkt einzeln: Liegt Z genau in der Mitte zwischen Punkt und Spiegelpunkt?" : "Prüf jeden Punkt einzeln: gleicher Abstand zu g? Steht die Verbindung senkrecht auf g?";
      t.erklaerung = falsch < 0 ? (k.art === "punkt" ? "Z liegt bei jedem Paar genau in der Mitte. Alles richtig." : "Bei jedem Paar ist der Abstand zu g gleich, und die Verbindung steht senkrecht auf g. Alles richtig.") : `${namen[falsch]}${P(S.p[falsch])} müsste bei ${namen[falsch]}'${P(S.q[falsch])} landen, nicht bei ${P(q[falsch])}.`;
    },
    // ----- Symmetrie von Figuren -----
    "achsen-zaehlen": (t, k, r) => {
      const X = 11, Y = 8, f = r.pick(FIG_INFO), p = setzeFigur(r, f, X, Y), a = achsenVon(p);
      Object.assign(t, { art: "wahl", frage: "Wie viele Symmetrieachsen hat die Figur?", text: "", optionen: ["0", "1", "2", "4"], loesung: String(a.length), geo: { p } });
      t.bild = zeichne({ X, Y, achsen: false }, [{ t: "poly", p, farbe: LILA }]);
      t.loesungBild = zeichne({ X, Y, achsen: false }, [{ t: "poly", p, farbe: LILA }].concat(a.map((x) => ({ t: "gerade", p: x.p, d: x.d, farbe: ORANGE, strich: true }))));
      t.tipp = "Stell dir vor, du faltest die Figur. Wo passen beide Hälften genau aufeinander? Probier senkrecht, waagerecht und schräg.";
      t.erklaerung = figurSatz(f.name, a.length);
    },
    "achse-wahl": (t, k, r) => {
      const X = 11, Y = 8, f = r.pick(FIG_INFO.filter((x) => x.achsen.length && x.achsen.length < 4)), p = setzeFigur(r, f, X, Y), a = achsenVon(p), M = a[0].p;
      const richtig = r.pick(a);
      const kand = r.shuffle([[1, 0], [0, 1], [1, 1], [1, -1], [2, 1], [1, 2], [2, -1], [1, -2]]).concat(p.length === 4 ? [kuerze(minus(p[2], p[0])), kuerze(minus(p[3], p[1]))] : []).reverse();
      const falsch = []; for (const d of kand) if (falsch.length < 2 && !a.some((x) => gleich(x.d, kuerze(d))) && !falsch.some((x) => gleich(x, d))) falsch.push(d);
      const linien = r.shuffle([richtig.d].concat(falsch)), namen = ["a", "b", "c"], farben = [ORANGE, GRUEN, "#2a6fdb"];
      Object.assign(t, { art: "wahl", frage: "Welche Gerade ist eine Symmetrieachse?", text: "", optionen: namen, loesung: namen[linien.indexOf(richtig.d)], geo: { p, M, linien } });
      t.bild = zeichne({ X, Y, achsen: false }, [{ t: "poly", p, farbe: LILA }].concat(linien.map((d, i) => ({ t: "gerade", p: M, d, name: namen[i], farbe: farben[i], strich: true, dick: 2.6 }))));
      t.tipp = "Falte in Gedanken an jeder Linie. Passen die Ecken genau aufeinander? Achtung: Eine Diagonale ist nicht immer eine Symmetrieachse.";
      t.erklaerung = `Nur an ${t.loesung} passen beide Hälften genau aufeinander. Bei den anderen landen die Ecken daneben.`;
    },
    "achse-setzen": (t, k, r) => {
      const X = 11, Y = 8;
      for (let v = 0; v < 400; v++) {
        const f = r.pick(FIG_INFO.filter((x) => x.achsen.length)), p = setzeFigur(r, f, X, Y), a = achsenVon(p);
        const listen = a.map((x) => gitterAchse(x, X, Y)).filter((l) => l.length >= 2);
        if (listen.length !== a.length) continue;
        const l0 = listen[0], alle = []; listen.forEach((l) => l.forEach((q) => { if (alle.indexOf(key(q)) < 0) alle.push(key(q)); }));
        gitter(t, { frage: "Zeichne eine Symmetrieachse ein. Tippe zwei Punkte an, durch die sie geht.", text: "", g: { X, Y, achsen: false }, basis: [{ t: "poly", p, farbe: LILA }], schritte: [{ name: "", erlaubt: alle }, { name: "", erlaubt: alle }], gerade: listen.map((l) => l.map(key)), loesung: [l0[0], l0[l0.length - 1]], verbinde: "achse", hinw: "falten", extra: a.map((x) => ({ t: "gerade", p: x.p, d: x.d, farbe: ORANGE, strich: true })), geo: { p } });
        t.tipp = "Wo müsstest du falten, damit beide Hälften genau aufeinanderliegen? Tippe zwei Punkte auf dieser Linie an, am besten weit auseinander.";
        t.erklaerung = figurSatz(f.name, a.length);
        return;
      }
    },
    "symart-wahl": (t, k, r) => {
      const X = 11, Y = 8, arten = ["nur achsensymmetrisch", "nur punktsymmetrisch", "achsen- und punktsymmetrisch", "keins von beiden"];
      const ziel = r.int(0, 3), art = (x) => (x.achsen.length && x.z ? 2 : x.achsen.length ? 0 : x.z ? 1 : 3);
      const f = r.pick(FIG_INFO.filter((x) => art(x) === ziel)), p = setzeFigur(r, f, X, Y), a = achsenVon(p), z = zentrumVon(p);
      Object.assign(t, { art: "wahl", frage: "Welche Symmetrie hat die Figur?", text: "", optionen: arten, loesung: arten[ziel], lang: true, geo: { p } });
      t.bild = zeichne({ X, Y, achsen: false }, [{ t: "poly", p, farbe: LILA }]);
      t.loesungBild = zeichne({ X, Y, achsen: false }, [{ t: "poly", p, farbe: LILA }].concat(a.map((x) => ({ t: "gerade", p: x.p, d: x.d, farbe: ORANGE, strich: true })), z ? [{ t: "punkt", p: z, name: "Z", farbe: GRUEN, ring: true }] : []));
      t.tipp = "Achsensymmetrisch: Du kannst falten. Punktsymmetrisch: Du drehst das Blatt auf den Kopf (halbe Drehung), und die Figur sieht gleich aus.";
      t.erklaerung = `${f.name.charAt(0).toUpperCase() + f.name.slice(1)}: ` + (a.length ? `${a.length === 1 ? "eine Symmetrieachse" : a.length + " Symmetrieachsen"}` : "keine Symmetrieachse") + (z ? ", und nach einer halben Drehung um Z sieht die Figur gleich aus." : ". Nach einer halben Drehung sieht die Figur anders aus, also nicht punktsymmetrisch.");
    },
    "zentrum-setzen": (t, k, r) => {
      const S = zentrumFigur(r);
      gitter(t, { frage: "Wo liegt das Symmetriezentrum Z? Tippe den Punkt an.", text: "", g: { X: 12, Y: 9, achsen: true }, basis: S.els, schritte: [{ name: "Z", erlaubt: [key(S.Z)] }], loesung: [S.Z], verbinde: "", hinw: "mitte", extra: S.linien, geo: { p: S.p, q: S.q } });
      zentrumTexte(t, S);
    },
    "zentrum-lesen": (t, k, r) => {
      const S = zentrumFigur(r);
      Object.assign(t, { art: "koord", frage: "Gib die Koordinaten des Symmetriezentrums Z an.", text: "", loesung: S.Z, name: "Z", geo: { p: S.p, q: S.q } });
      t.bild = zeichne({ X: 12, Y: 9, achsen: true }, S.els);
      t.loesungBild = zeichne({ X: 12, Y: 9, achsen: true }, S.els.concat(S.linien, [{ t: "punkt", p: S.Z, name: "Z", farbe: GRUEN, ring: true }]));
      zentrumTexte(t, S);
    },
    // ----- Vierecke -----
    "viereck-wahl": (t, k, r) => {
      const X = 11, Y = 8, arten = k.arten || VIERECKE, art = r.pick(arten), p = viereck(r, art, X, Y);
      Object.assign(t, { art: "wahl", frage: "Wie heißt dieses Viereck? Wähle den genauesten Namen.", text: "", optionen: r.shuffle([art].concat(r.sample(VIERECKE.filter((x) => x !== art), 3))), loesung: art, geo: { p } });
      t.bild = zeichne({ X, Y, achsen: false }, [{ t: "poly", p, farbe: LILA }]);
      t.tipp = "Prüf der Reihe nach: Welche Seiten sind parallel? Gibt es rechte Winkel? Welche Seiten sind gleich lang?";
      t.erklaerung = EIGEN[art];
    },
    "viereck-namen": (t, k, r) => {
      const X = 11, Y = 8, art = r.pick(["Quadrat", "Rechteck", "Raute", "Parallelogramm", "Rechteck", "Raute"]), p = viereck(r, art, X, Y), namen = namenVon(p);
      Object.assign(t, { art: "mehr", frage: "Dieses Viereck hört auf mehrere Namen. Tippe alle an, die passen.", optionen: VIERECKE.concat(["Dreieck"]), loesung: namen, gruppe: "", geo: { p } });
      t.bild = zeichne({ X, Y, achsen: false }, [{ t: "poly", p, farbe: LILA }]);
      t.tipp = "Denk an das Haus der Vierecke: Jedes Viereck heißt auch so wie alle Zimmer, die darunter erreichbar sind.";
      t.erklaerung = `${EIGEN[art]} Deshalb passt auch: ${namen.slice(1).join(", ")}.`;
    },
    "ergaenze-setzen": (t, k, r) => {
      const X = 11, Y = 8, art = r.pick(k.arten || ["Parallelogramm", "Parallelogramm", "Rechteck", "Raute", "Quadrat"]), p = viereck(r, art, X, Y), D = p[3];
      gitter(t, { frage: `Setze D so, dass ${art === "Raute" ? "die Raute" : art === "Parallelogramm" ? "das Parallelogramm" : art === "Rechteck" ? "das Rechteck" : "das Quadrat"} ABCD entsteht.`, text: "", g: { X, Y, achsen: true }, basis: [{ t: "poly", p: p.slice(0, 3), offen: true, farbe: LILA }].concat(ecken(p, NAMEN, LILA).slice(0, 3)), schritte: [{ name: "D", erlaubt: [key(D)] }], loesung: [D], verbinde: "ergaenze", ab: [p[2], p[0]], hinw: "parallel4", extra: [], geo: { p, art } });
      const v = minus(p[2], p[1]);
      t.tipp = "Gegenüberliegende Seiten sind parallel und gleich lang. Zähl die Kästchen von B nach C und geh von A aus genauso.";
      t.erklaerung = `Von B nach C geht es ${weg(v)}. Von A aus genauso, dann bist du bei D${P(D)}.`;
    },
    // ----- Kreise -----
    "kreisname-wahl": (t, k, r) => {
      const X = 10, Y = 8, rad = r.int(2, 3), M = [r.int(4, 6), 4], teil = r.int(0, 3);
      const opts = ["Radius", "Durchmesser", "Mittelpunkt", "Kreislinie"], d = r.pick([[1, 0], [0, 1], [0.6, 0.8], [0.8, -0.6], [-0.6, 0.8]]), E = plus(M, mal(d, rad)), F = minus(M, mal(d, rad));
      const els = [{ t: "kreis", m: M, r: rad, farbe: teil === 3 ? ORANGE : LILA, dick: teil === 3 ? 6 : 3 }];
      if (teil === 0) els.push({ t: "strecke", a: M, b: E, farbe: ORANGE, dick: 5 }, { t: "punkt", p: M, farbe: LILA });
      if (teil === 1) els.push({ t: "strecke", a: F, b: E, farbe: ORANGE, dick: 5 }, { t: "punkt", p: M, farbe: LILA });
      if (teil === 2) els.push({ t: "punkt", p: M, farbe: ORANGE, ring: true });
      if (teil === 3) els.push({ t: "punkt", p: M, farbe: LILA });
      Object.assign(t, { art: "wahl", frage: "Wie heißt das orange markierte Teil?", text: "", optionen: opts, loesung: opts[teil], geo: { teil } });
      t.bild = zeichne({ X, Y, achsen: false }, els);
      t.tipp = "Geht die Strecke von der Mitte bis zum Rand oder einmal ganz durch?";
      t.erklaerung = ["Der Radius r geht vom Mittelpunkt bis zur Kreislinie.", "Der Durchmesser d geht durch den Mittelpunkt, von Rand zu Rand. Er ist doppelt so lang wie der Radius.", "Der Mittelpunkt M ist von allen Punkten der Kreislinie gleich weit entfernt. Dort steckt die Zirkelspitze.", "Die Kreislinie ist der Rand. Alle ihre Punkte sind gleich weit von M entfernt."][teil];
    },
    "kreislage-bild": (t, k, r) => kreisLage(t, r, true),
    "kreislage-kopf": (t, k, r) => kreisLage(t, r, false),
    "kreis-setzen": (t, k, r) => {
      const X = 11, Y = 9, rad = r.int(2, 4), M = [r.int(rad, X - rad), r.int(rad, Y - rad)], durch = r.f() < 0.35;
      const punkte = []; for (let x = 0; x <= X; x++) for (let y = 0; y <= Y; y++) if (q2(minus([x, y], M)) === rad * rad) punkte.push([x, y]);
      gitter(t, { frage: durch ? `Zeichne den Kreis um M${P(M)} mit dem Durchmesser d = ${2 * rad} cm.` : `Zeichne den Kreis um M${P(M)} mit dem Radius r = ${rad} cm.`, text: "Tippe zuerst M an (Zirkelspitze), dann einen Punkt auf der Kreislinie (Zirkelmine). Ein Kästchen ist hier 1 cm.", g: { X, Y, achsen: true }, basis: [], schritte: [{ name: "M", erlaubt: [key(M)] }, { name: "", erlaubt: punkte.map(key) }], loesung: [M, punkte[0]], verbinde: "kreis", hinw: "kreis", extra: [], geo: { M, r: rad } });
      t.tipp = durch ? "Der Durchmesser geht einmal ganz durch. Der Zirkel braucht den Radius, also die Hälfte." : `Stell den Zirkel auf ${rad} cm ein: Von M genau ${rad} nach rechts, links, oben oder unten liegt ein Punkt der Kreislinie.`;
      t.erklaerung = (durch ? `Der Radius ist die Hälfte vom Durchmesser: ${2 * rad} : 2 = ${rad} cm. ` : "") + `Zirkelspitze in M${P(M)}, Zirkel auf ${rad} cm, dann rundherum.`;
    },
    "kreis-rechnen": (t, k, r) => {
      const mm = r.f() < 0.3, rad = mm ? r.int(12, 48) : r.int(3, 18) / 2, zuD = r.f() < 0.5, e = mm ? "mm" : "cm", z = (v) => String(v).replace(".", ",");
      Object.assign(t, { art: "zahl", frage: zuD ? "Wie lang ist der Durchmesser?" : "Wie lang ist der Radius?", text: zuD ? `Ein Kreis hat den Radius r = ${z(rad)} ${e}.` : `Ein Kreis hat den Durchmesser d = ${z(2 * rad)} ${e}.`, loesung: zuD ? 2 * rad : rad, einheit: e, toleranz: 0 });
      t.tipp = "Der Durchmesser ist doppelt so lang wie der Radius.";
      t.erklaerung = zuD ? `d = 2 · r = 2 · ${z(rad)} = ${z(2 * rad)} ${e}.` : `r = d : 2 = ${z(2 * rad)} : 2 = ${z(rad)} ${e}.`;
    },
    // ----- Zeichnen auf Papier -----
    papier: (t, k, r) => { t.papier = { material: [], schritte: [] }; PAPIER[k.form](t, k, r); },
  };

  const EIGEN = {
    Quadrat: "Vier gleich lange Seiten und vier rechte Winkel: ein Quadrat.",
    Rechteck: "Benachbarte Seiten stehen senkrecht aufeinander, aber nicht alle Seiten sind gleich lang: ein Rechteck.",
    Raute: "Vier gleich lange Seiten, aber keine rechten Winkel: eine Raute.",
    Parallelogramm: "Gegenüberliegende Seiten sind parallel, es gibt keine rechten Winkel und nicht alle Seiten sind gleich lang: ein Parallelogramm.",
    Drachenviereck: "Immer zwei benachbarte Seiten sind gleich lang, parallele Seiten gibt es nicht: ein Drachenviereck.",
    Trapez: "Nur zwei gegenüberliegende Seiten sind parallel: ein Trapez.",
  };
  const weg = (v) => [v[0] ? `${Math.abs(v[0])} nach ${v[0] > 0 ? "rechts" : "links"}` : "", v[1] ? `${Math.abs(v[1])} nach ${v[1] > 0 ? "oben" : "unten"}` : ""].filter(Boolean).join(" und ");
  const figurSatz = (name, n) => `${name.charAt(0).toUpperCase() + name.slice(1)} hat ${n === 0 ? "keine Symmetrieachse" : n === 1 ? "genau eine Symmetrieachse" : n + " Symmetrieachsen"}.` + (/Parallelogramm/.test(name) ? " Beim Falten passt nichts aufeinander. Dafür ist es punktsymmetrisch." : /Rechteck/.test(name) ? " Die Diagonalen gehören nicht dazu: Beim Falten an der Diagonale liegen die Ecken nicht aufeinander." : "");
  // Gitterpunkte auf einer Achse, deren Punkt auch halbe Koordinaten oder Drittel haben darf
  function gitterAchse(a, X, Y) { const out = []; for (let x = 0; x <= X; x++) for (let y = 0; y <= Y; y++) if (Math.abs(kreuz(a.d, minus([x, y], a.p))) < 1e-9) out.push([x, y]); return out; }
  function spiegelTexte(t, k, S, namen) {
    if (k.art === "punkt") {
      t.tipp = "Geh vom Punkt zu Z und zähl die Kästchen. Dann geh von Z aus genauso weit in dieselbe Richtung weiter.";
      t.erklaerung = `Von ${namen[0]} zu Z geht es ${weg(minus(S.Z, S.p[0]))}. Noch einmal genauso, dann bist du bei ${namen[0]}'${P(S.q[0])}.` + (namen.length > 1 ? " Genauso bei den anderen: " + namen.slice(1).map((n, i) => n + "'" + P(S.q[i + 1])).join(", ") + "." : "");
    } else {
      t.tipp = S.g.d[0] && S.g.d[1] ? "Schräge Achse: Geh von jedem Punkt quer über die Kästchen-Ecken, im rechten Winkel zu g. So viele Ecken bis g, so viele dahinter." : "Zähl von jedem Punkt die Kästchen bis g, immer senkrecht zu g. Genauso viele auf der anderen Seite.";
      const i = S.p.findIndex((q, j) => !gleich(q, S.q[j]));
      t.erklaerung = `${namen[i]}: ${treppeText(S.p[i], S.g)}. ` + namen.map((n, j) => n + "'" + P(S.q[j])).join(", ") + "." + (S.p.some((q, j) => gleich(q, S.q[j])) ? " Ein Punkt auf der Achse bleibt, wo er ist." : "");
    }
  }
  function zentrumFigur(r) {
    const X = 12, Y = 9;
    const S = spiegelDaten(r, { art: "punkt" }, 3, X, Y), S4 = r.f() < 0.4 ? viereck(r, "Parallelogramm", X, Y) : null;
    if (S4) { const z2x = plus(S4[0], S4[2]); if (z2x[0] % 2 === 0 && z2x[1] % 2 === 0) return { Z: mal(z2x, 0.5), p: [S4[0], S4[1]], q: [S4[2], S4[3]], els: [{ t: "poly", p: S4, farbe: LILA }], linien: hilfslinien([S4[0], S4[1]], [S4[2], S4[3]]) }; }
    return { Z: S.Z, p: S.p, q: S.q, els: [{ t: "poly", p: S.p, farbe: LILA }, { t: "poly", p: S.q, farbe: LILA }], linien: hilfslinien(S.p, S.q) };
  }
  function zentrumTexte(t, S) {
    t.tipp = "Verbinde eine Ecke mit der Ecke, die ihr genau gegenüberliegt. Mach das zweimal. Wo sich die Linien schneiden, liegt Z.";
    t.erklaerung = `Verbinde gegenüberliegende Ecken, zum Beispiel ${P(S.p[0])} mit ${P(S.q[0])}. Alle Verbindungen treffen sich in Z${P(S.Z)}, genau in der Mitte.`;
  }
  function kreisLage(t, r, mitBild) {
    const X = 12, Y = 9, opts = ["auf dem Kreis", "innerhalb des Kreises", "außerhalb des Kreises"], ziel = r.int(0, 2);
    for (let v = 0; v < 3000; v++) {
      const rad = r.int(2, 5), M = [r.int(2, X - 2), r.int(2, Y - 2)];
      if (M[0] - rad < 0 || M[0] + rad > X || M[1] - rad < -0.5 || M[1] + rad > Y + 0.5) continue;
      const A = [r.int(0, X), r.int(0, Y)], e = q2(minus(A, M)), d = Math.sqrt(e);
      const lage = e === rad * rad ? 0 : e < rad * rad ? 1 : 2;
      if (lage !== ziel || gleich(A, M) || (lage && (Math.abs(d - rad) < 0.35 || Math.abs(d - rad) > 1.9))) continue;
      Object.assign(t, { art: "wahl", frage: "Wo liegt der Punkt A?", text: `Kreis um M${P(M)} mit dem Radius r = ${rad} cm, Punkt A${P(A)}`, optionen: opts, loesung: opts[lage], geo: { M, r: rad, A } });
      const els = [{ t: "punkt", p: M, name: "M", farbe: LILA }, { t: "punkt", p: A, name: "A", farbe: ORANGE, weg: [0.9, 0.5] }];
      const kreis = { t: "kreis", m: M, r: rad, farbe: LILA };
      t.bild = zeichne({ X, Y, achsen: true }, mitBild ? [kreis].concat(els) : els);
      if (!mitBild) t.loesungBild = zeichne({ X, Y, achsen: true }, [kreis].concat(els));
      t.tipp = mitBild ? "«Auf dem Kreis» heißt: genau auf der Linie." : "Zeichne den Kreis auf Papier oder überleg: Ist A näher an M als der Radius, genau so weit oder weiter weg?";
      t.erklaerung = lage === 0 ? `A ist genau ${rad} cm von M entfernt, also so weit wie der Radius. A liegt auf der Kreislinie.` : lage === 1 ? `A ist weniger als ${rad} cm von M entfernt, also liegt A innerhalb.` : `A ist mehr als ${rad} cm von M entfernt, also liegt A außerhalb.`;
      return;
    }
  }

  // ---------- Zeichenaufgaben für Papier: «frage» mit prüfbarer Antwort oder Selbst-Check mit Lösungsbild ----------
  const GEO_M = "Geodreieck", ZIRKEL = "Zirkel";
  const ksText = (x, y) => `Zeichne ein Koordinatensystem: x-Achse bis ${x}, y-Achse bis ${y}. 1 cm ist eine Einheit (2 Kästchen).`;
  const groesste = (pts) => [Math.max(...pts.map((q) => q[0])), Math.max(...pts.map((q) => q[1]))];
  const PAPIER = {
    // Parallele mit mehr als 4 cm Abstand: Hilfsgerade senkrecht zu g
    weit: (t, k, r) => {
      const d = r.pick([5, 5.5, 6, 6.5, 7]);
      Object.assign(t, { art: "selbst", frage: `Zeichne zwei parallele Geraden g und h mit ${cm(d)} Abstand.`, text: "" });
      t.papier = { material: [GEO_M], schritte: ["Zeichne eine schräge Gerade g quer über dein Blatt.", `Zeichne die Parallele h im Abstand ${cm(d)}. Die Hilfslinien auf dem Geodreieck reichen nur bis 4 cm. Du brauchst also einen Trick.`] };
      const g = { X: 12, Y: 9, achsen: false };
      t.loesungBild = zeichne(g, [{ t: "gerade", p: [2, 2], d: [4, 1], name: "g", farbe: LILA }, { t: "gerade", p: [1, 6], d: [4, 1], name: "h", farbe: GRUEN }, { t: "gerade", p: [2, 2], d: [-1, 4], farbe: GRAU, strich: true }, { t: "winkel", s: [2, 2], u: [4, 1], v: [-1, 4], farbe: ORANGE }, { t: "winkel", s: [1, 6], u: [4, 1], v: [-1, 4], farbe: ORANGE }, { t: "text", p: [2.7, 4.5], text: cm(d), farbe: ORANGE, gr: 17 }, { t: "text", p: [3.9, 3.4], text: "Hilfsgerade", farbe: "#7a7399" }]);
      t.liste = ["Ich habe eine Hilfsgerade senkrecht zu g gezeichnet.", `Auf der Hilfsgeraden habe ich genau ${cm(d)} abgemessen.`, "h steht auch senkrecht auf der Hilfsgeraden.", `Nachgemessen an zwei Stellen: überall ${cm(d)}, höchstens 1 mm daneben.`];
      t.tipp = "Der Trick heißt Hilfsgerade: Zeichne zuerst eine Senkrechte zu g. Miss auf ihr den Abstand ab. Dort kommt die nächste Senkrechte hin.";
      t.erklaerung = "Hilfsgerade senkrecht zu g, Abstand darauf abmessen, dann h senkrecht zur Hilfsgeraden. Zwei Geraden, die auf derselben Hilfsgeraden senkrecht stehen, sind parallel.";
    },
    linien: (t, k, r) => {
      const a = r.int(8, 15) / 2;
      Object.assign(t, { art: "selbst", frage: "Zeichne eine Strecke, einen Strahl und eine Gerade.", text: "" });
      t.papier = { material: [GEO_M], schritte: [`Zeichne die Strecke AB mit der Länge ${cm(a)}.`, "Zeichne einen Strahl, der in C beginnt und durch D geht.", "Zeichne die Gerade g durch die Punkte E und F."] };
      t.loesungBild = zeichne({ X: 12, Y: 8, achsen: false }, [{ t: "strecke", a: [1, 7], b: [1 + a, 7], farbe: LILA, name: cm(a) }, { t: "punkt", p: [1, 7], name: "A", farbe: TEXT, weg: [0, -1] }, { t: "punkt", p: [1 + a, 7], name: "B", farbe: TEXT, weg: [0, -1] }, { t: "strecke", a: [1, 4], b: [12.4, 4], farbe: GRUEN }, { t: "punkt", p: [1, 4], name: "C", farbe: TEXT, weg: [0, -1] }, { t: "punkt", p: [5, 4], name: "D", farbe: TEXT, weg: [0, -1] }, { t: "gerade", p: [3, 1], d: [1, 0], farbe: ORANGE, name: "g" }, { t: "punkt", p: [3, 1], name: "E", farbe: TEXT, weg: [0, 1] }, { t: "punkt", p: [8, 1], name: "F", farbe: TEXT, weg: [0, 1] }]);
      t.liste = [`Die Strecke hört genau bei A und B auf und ist ${cm(a)} lang.`, "Der Strahl beginnt genau bei C und läuft über D hinaus.", "Die Gerade läuft über E und über F hinaus.", "Alle Punkte sind beschriftet."];
      t.tipp = "Strecke: zwei Enden. Strahl: ein Anfang, kein Ende. Gerade: kein Anfang, kein Ende.";
      t.erklaerung = "Strecke: Anfang und Ende. Strahl: nur ein Anfang. Gerade: läuft auf beiden Seiten weiter.";
    },
    // Senkrechte oder Parallele im Koordinatensystem, geprüft über den Schnittpunkt mit einer Achse
    schnitt: (t, k, r) => {
      const X = 10, Y = 9;
      for (let v = 0; v < 4000; v++) {
        const d = r.pick([[1, 1], [1, -1], [2, 1], [1, 2], [2, -1], [1, -2], [3, 1], [3, -1]]), lage = r.pick(["senkrecht", "parallel"]);
        const h = lage === "parallel" ? d : [-d[1], d[0]], unten = r.f() < 0.5, S = unten ? [r.int(1, X - 1), 0] : [0, r.int(1, Y - 1)];
        const m = r.int(1, 3) * (r.f() < 0.5 ? -1 : 1), Q = plus(S, mal(h, m)), A = [r.int(0, X), r.int(0, Y)], B = plus(A, mal(d, r.int(1, 4)));
        if (![Q, A, B].every((p) => drin(p, X, Y)) || q2(minus(B, A)) < 9 || q2(minus(Q, S)) < 4 || gleich(Q, S)) continue;
        const ab = Math.abs(kreuz(d, minus(Q, A))) / Math.sqrt(q2(d)); if (ab < 1.5) continue;
        if (Q[0] === 0 || Q[1] === 0) continue;
        Object.assign(t, { art: "koord", frage: `In welchem Punkt schneidet h die ${unten ? "x" : "y"}-Achse?`, text: "", loesung: S, name: "S", geo: { A, B, Q, lage, unten } });
        t.papier = { material: [GEO_M], schritte: [ksText(X, Y), `Trage A${P(A)}, B${P(B)} und P${P(Q)} ein.`, "Zeichne die Gerade g durch A und B.", `Zeichne die Gerade h durch P, ${lage === "parallel" ? "parallel" : "senkrecht"} zu g, bis sie die ${unten ? "x" : "y"}-Achse schneidet.`] };
        t.loesungBild = zeichne({ X, Y, achsen: true }, [{ t: "gerade", p: A, d, name: "g", farbe: LILA }, { t: "gerade", p: Q, d: h, name: "h", farbe: GRUEN }, { t: "punkt", p: A, name: "A", farbe: LILA }, { t: "punkt", p: B, name: "B", farbe: LILA }, { t: "punkt", p: Q, name: "P", farbe: GRUEN }, { t: "punkt", p: S, name: "S", farbe: ORANGE, ring: true, weg: [1, 1] }]);
        t.tipp = lage === "parallel" ? "Leg das Geodreieck so an, dass eine der parallelen Hilfslinien genau auf g liegt und die lange Kante durch P geht." : "Leg die Mittellinie des Geodreiecks genau auf g und schieb es, bis die lange Kante durch P geht.";
        t.erklaerung = `h geht durch P${P(Q)} und trifft die ${unten ? "x" : "y"}-Achse in S${P(S)}. Auf der ${unten ? "x-Achse ist y immer 0" : "y-Achse ist x immer 0"}.`;
        return;
      }
    },
    achse: (t, k, r) => {
      const X = 11, Y = 9, S = spiegelDaten(r, { art: "achse", richtung: k.richtung || "diagonal" }, 3, X, Y), pts = gitterAuf(S.g, X, Y), E = pts[0], F = pts[pts.length - 1], i = 2, gr = groesste(S.p.concat(S.q, [E, F]));
      Object.assign(t, { art: "koord", frage: "Welche Koordinaten hat C'?", text: "", loesung: S.q[i], name: "C'", geo: { p: S.p, E, F, i } });
      t.papier = { material: [GEO_M], schritte: [ksText(Math.max(gr[0], 5), Math.max(gr[1], 5)), `Trage ${S.p.map((q, j) => punktText(NAMEN[j], q)).join(", ")} ein und verbinde sie zu einem Dreieck.`, `Zeichne die Gerade g durch E${P(E)} und F${P(F)}.`, "Spiegele das Dreieck mit dem Geodreieck an g. Beschrifte A', B' und C'."] };
      t.loesungBild = zeichne({ X, Y, achsen: true }, [achsEl(S)].concat(hilfslinien(S.p, S.q), figEl(S.p, NAMEN, LILA), figEl(S.q, ["A'", "B'", "C'"], GRUEN)));
      t.tipp = "Mittellinie des Geodreiecks auf g legen, lange Kante durch den Punkt. Abstand ablesen und auf der anderen Seite gleich weit abtragen.";
      t.erklaerung = `${NAMEN.slice(0, 3).map((n, j) => n + "'" + P(S.q[j])).join(", ")}. Die Verbindung von Punkt und Spiegelpunkt steht immer senkrecht auf g, und g liegt genau in der Mitte.`;
    },
    punkt: (t, k, r) => {
      const X = 11, Y = 9, n = k.ecken || 3, S = spiegelDaten(r, { art: "punkt" }, n, X, Y), i = n - 1, gr = groesste(S.p.concat(S.q)), nm = NAMEN.slice(0, n);
      Object.assign(t, { art: "koord", frage: `Welche Koordinaten hat ${nm[i]}'?`, text: "", loesung: S.q[i], name: nm[i] + "'", geo: { p: S.p, Z: S.Z, i } });
      t.papier = { material: [GEO_M], schritte: [ksText(Math.max(gr[0], 5), Math.max(gr[1], 5)), `Trage ${S.p.map((q, j) => punktText(NAMEN[j], q)).join(", ")} ein und verbinde sie zu einem ${n === 3 ? "Dreieck" : "Viereck"}.`, `Trage das Symmetriezentrum Z${P(S.Z)} ein.`, `Spiegele die Figur an Z. Beschrifte alle Spiegelpunkte.`] };
      t.loesungBild = zeichne({ X, Y, achsen: true }, [achsEl(S)].concat(hilfslinien(S.p, S.q), figEl(S.p, nm, LILA), figEl(S.q, nm.map((z) => z + "'"), GRUEN)));
      t.tipp = "Leg die 0 des Geodreiecks auf Z und die lange Kante durch den Punkt. Auf beiden Seiten von Z muss derselbe Abstand stehen.";
      t.erklaerung = `${nm.map((z, j) => z + "'" + P(S.q[j])).join(", ")}. Z liegt bei jedem Paar genau in der Mitte.`;
    },
    viereck: (t, k, r) => {
      const art = r.pick(k.arten || ["Parallelogramm", "Parallelogramm", "Rechteck", "Raute"]);
      let a = r.int(10, 14) / 2, b = r.int(6, 9) / 2; if (art === "Raute" || art === "Quadrat") { a = r.int(7, 11) / 2; b = a; }
      const mm = r.f() < 0.35, z = (v) => (mm ? v * 10 + " mm" : cm(v)), art4 = art === "Raute" ? "eine Raute" : "ein " + art;
      const w = art === "Parallelogramm" || art === "Raute" ? [0.5, Math.sqrt(0.75)] : [0, 1], g = { X: 13, Y: 6, achsen: false };
      const p = [[1.5, 1], [1.5 + a, 1], [1.5 + a + w[0] * b, 1 + w[1] * b], [1.5 + w[0] * b, 1 + w[1] * b]];
      Object.assign(t, { art: "selbst", frage: `Zeichne ${art4} mit ${a === b ? `der Seitenlänge a = ${z(a)}` : `den Seitenlängen a = ${z(a)} und b = ${z(b)}`}.`, text: "" });
      t.papier = { material: [GEO_M], schritte: [`Zeichne die Strecke AB mit ${z(a)}.`, `Zeichne in B die Strecke BC mit ${z(b)}${art === "Rechteck" || art === "Quadrat" ? ", senkrecht zu AB" : ", schräg nach oben"}.`, "Zeichne zu beiden Strecken die Parallelen. Wo sie sich schneiden, ist D.", "Beschrifte die Ecken gegen den Uhrzeigersinn."] };
      t.loesungBild = zeichne(g, [{ t: "poly", p, farbe: LILA }].concat(ecken(p, NAMEN, LILA), [{ t: "text", p: [1.5 + a / 2, 0.55], text: "a = " + z(a), farbe: ORANGE }, { t: "text", p: [1.5 + a + (w[0] * b) / 2 + 1.55, 1 + (w[1] * b) / 2], text: "b = " + z(b), farbe: ORANGE }], art === "Rechteck" || art === "Quadrat" ? [{ t: "winkel", s: p[1], u: [-1, 0], v: [0, 1], farbe: ORANGE }, { t: "winkel", s: p[0], u: [1, 0], v: [0, 1], farbe: ORANGE }] : []));
      t.liste = ["Gegenüberliegende Seiten sind parallel (mit dem Geodreieck geprüft).", `Nachgemessen: Auch CD ist ${z(a)} und DA ist ${z(b)} lang, höchstens 1 mm daneben.`, art === "Rechteck" || art === "Quadrat" ? "Alle vier Winkel sind rechte Winkel." : "Es gibt keinen rechten Winkel. Der Winkel bei B darf anders sein als auf dem Bild.", "A, B, C und D stehen gegen den Uhrzeigersinn."];
      t.tipp = "Erst AB, dann BC, dann die beiden Parallelen. D ergibt sich von selbst.";
      t.erklaerung = `${EIGEN[art]} Wenn die Parallelen genau gezeichnet sind, stimmen die anderen beiden Seiten von selbst.`;
    },
    kreis: (t, k, r) => {
      const X = 12, Y = 10;
      for (let v = 0; v < 5000; v++) {
        const rad = r.int(2, 5), M = [r.int(rad, X - rad), r.int(rad, Y - rad)], auf = [], nah = [], fern = [];
        for (let x = 0; x <= X; x++) for (let y = 0; y <= Y; y++) { const e = q2(minus([x, y], M)), d = Math.sqrt(e); if (e === rad * rad) auf.push([x, y]); else if (d < rad - 0.3 && d > rad - 1.5 && d > 0) nah.push([x, y]); else if (d > rad + 0.3 && d < rad + 1.5) fern.push([x, y]); }
        if (!auf.length || nah.length < 1 || fern.length < 1) continue;
        const wahl = r.shuffle([r.pick(auf), r.pick(nah), r.pick(fern)]), i = wahl.findIndex((q) => q2(minus(q, M)) === rad * rad), durch = r.f() < 0.4;
        Object.assign(t, { art: "wahl", frage: "Welcher Punkt liegt genau auf dem Kreis?", text: "", optionen: ["A", "B", "C"], loesung: NAMEN[i], geo: { M, r: rad, wahl } });
        t.papier = { material: [GEO_M, ZIRKEL], schritte: [ksText(X, Y), durch ? `Zeichne einen Kreis um M${P(M)} mit dem Durchmesser ${2 * rad} cm.` : `Zeichne einen Kreis um M${P(M)} mit dem Radius ${rad} cm.`, `Trage ${wahl.map((q, j) => punktText(NAMEN[j], q)).join(", ")} ein.`] };
        t.loesungBild = zeichne({ X, Y, achsen: true }, [{ t: "kreis", m: M, r: rad, farbe: LILA }, { t: "punkt", p: M, name: "M", farbe: LILA }].concat(wahl.map((q, j) => ({ t: "punkt", p: q, name: NAMEN[j], farbe: j === i ? GRUEN : ORANGE, ring: j === i, weg: [0.9, 0.5] }))));
        t.tipp = durch ? `Der Zirkel braucht den Radius: ${2 * rad} : 2. Stell ihn am Geodreieck ein.` : "Zirkel am Geodreieck einstellen, Spitze in M stecken, nur am Griff anfassen.";
        const lage = (q) => (q2(minus(q, M)) < rad * rad ? "innerhalb" : "außerhalb");
        t.erklaerung = (durch ? `Radius: ${2 * rad} : 2 = ${rad} cm. ` : "") + `${NAMEN[i]} ist genau ${rad} cm von M entfernt. ` + wahl.map((q, j) => (j === i ? "" : `${NAMEN[j]} liegt ${lage(q)}.`)).filter(Boolean).join(" ");
        return;
      }
    },
    zweikreise: (t, k, r) => {
      const X = 12, Y = 8, ziel = r.f() < 0.65 ? 2 : 0;
      for (let v = 0; v < 5000; v++) {
        const a = r.int(2, 4), b = r.int(2, 3), A = [r.int(a, X - a), r.int(a, Y - a)], B = [r.int(b, X - b), r.int(b, Y - b)];
        const d = Math.sqrt(q2(minus(B, A))), n = d < a + b && d > Math.abs(a - b) ? 2 : 0;
        if (n !== ziel || d < 1 || Math.abs(d - (a + b)) < 0.7 || Math.abs(d - Math.abs(a - b)) < 0.7) continue;
        Object.assign(t, { art: "zahl", frage: "In wie vielen Punkten schneiden sich die beiden Kreise?", text: "", loesung: n, einheit: "", toleranz: 0, geo: { A, a, B, b } });
        t.papier = { material: [GEO_M, ZIRKEL], schritte: [ksText(X, Y), `Zeichne einen Kreis um P${P(A)} mit dem Durchmesser ${2 * a} cm.`, `Zeichne einen Kreis um Q${P(B)} mit dem Radius ${b} cm.`] };
        t.loesungBild = zeichne({ X, Y, achsen: true }, [{ t: "kreis", m: A, r: a, farbe: LILA }, { t: "kreis", m: B, r: b, farbe: GRUEN }, { t: "punkt", p: A, name: "P", farbe: LILA }, { t: "punkt", p: B, name: "Q", farbe: GRUEN }]);
        t.tipp = `Achtung: Einmal steht da Durchmesser, einmal Radius. Für den ersten Kreis stellst du den Zirkel auf ${2 * a} : 2 ein.`;
        t.erklaerung = `Kreis um P: Radius ${a} cm, Kreis um Q: Radius ${b} cm. ` + (n ? "Sie schneiden sich in 2 Punkten." : "Sie haben keinen gemeinsamen Punkt.");
        return;
      }
    },
    // Punkte eintragen und verbinden: Welches Viereck entsteht?
    figur: (t, k, r) => {
      const X = 10, Y = 8, art = r.pick(VIERECKE), p = viereck(r, art, X, Y), gr = groesste(p);
      Object.assign(t, { art: "wahl", frage: "Welches besondere Viereck entsteht? Wähle den genauesten Namen.", text: "", optionen: VIERECKE.slice(), loesung: art, geo: { p } });
      t.papier = { material: [GEO_M], schritte: [ksText(Math.max(gr[0], 5), Math.max(gr[1], 5)), `Trage ${p.map((q, j) => punktText(NAMEN[j], q)).join(", ")} ein.`, "Verbinde die Punkte der Reihe nach, zuletzt D mit A."] };
      t.loesungBild = zeichne({ X, Y, achsen: true }, figEl(p, NAMEN, LILA));
      t.tipp = "Prüf mit dem Geodreieck: parallele Seiten? Rechte Winkel? Gleich lange Seiten?";
      t.erklaerung = EIGEN[art];
    },
    // Diagonalen schneiden sich: genaues Zeichnen zeigt sich am Schnittpunkt
    diagonalen: (t, k, r) => {
      const X = 10, Y = 8;
      for (let v = 0; v < 2000; v++) {
        const p = viereck(r, r.pick(["Parallelogramm", "Rechteck", "Raute"]), X, Y), s2 = plus(p[0], p[2]); if (s2[0] % 2 || s2[1] % 2 || flaeche2(p) < 16) continue;
        const S = mal(s2, 0.5), gr = groesste(p);
        Object.assign(t, { art: "koord", frage: "In welchem Punkt S schneiden sich die Strecken AC und BD?", text: "", loesung: S, name: "S", geo: { p } });
        t.papier = { material: [GEO_M], schritte: [ksText(Math.max(gr[0], 5), Math.max(gr[1], 5)), `Trage ${p.map((q, j) => punktText(NAMEN[j], q)).join(", ")} ein und verbinde sie zu einem Viereck.`, "Zeichne die Strecken AC und BD ein (die Diagonalen)."] };
        t.loesungBild = zeichne({ X, Y, achsen: true }, figEl(p, NAMEN, LILA).concat([{ t: "strecke", a: p[0], b: p[2], farbe: GRUEN }, { t: "strecke", a: p[1], b: p[3], farbe: GRUEN }, { t: "punkt", p: S, name: "S", farbe: ORANGE, ring: true, weg: [1, 0.2] }]));
        t.tipp = "AC heißt: von A nach C. BD heißt: von B nach D. Zeichne mit spitzem Bleistift und Lineal.";
        t.erklaerung = `Die Diagonalen schneiden sich in S${P(S)}.`;
        return;
      }
    },
    // Schatzsuche: erst an g spiegeln, dann an Z
    schatz: (t, k, r) => {
      const X = 12, Y = 10;
      for (let v = 0; v < 3000; v++) {
        const S = spiegelDaten(r, { art: "achse", richtung: "alle" }, 3, X, Y), Z = [r.int(2, X - 2), r.int(2, Y - 2)], q2x = S.q.map((q) => spiegelPunkt(q, Z));
        if (!q2x.every((q) => drin(q, X, Y)) || S.q.concat(S.p).some((q) => gleich(q, Z)) || q2x.some((q) => S.p.concat(S.q).some((w) => gleich(q, w)))) continue;
        const pts = gitterAuf(S.g, X, Y), E = pts[0], F = pts[pts.length - 1];
        Object.assign(t, { art: "koord", frage: "Wo liegt der Schatz? Gib die Koordinaten von B'' an.", text: "", loesung: q2x[1], name: "B''", boss: true, geo: { p: S.p, E, F, Z, i: 1, schatz: true } });
        t.papier = { material: [GEO_M], schritte: [ksText(X, Y), `Zeichne das Dreieck ${S.p.map((q, j) => punktText(NAMEN[j], q)).join(", ")}.`, `Zeichne die Gerade g durch E${P(E)} und F${P(F)}. Spiegele das Dreieck an g: A', B', C'.`, `Spiegele das neue Dreieck am Punkt Z${P(Z)}: A'', B'', C''.`, "Beim Punkt B'' liegt der Schatz."] };
        t.loesungBild = zeichne({ X, Y, achsen: true }, [achsEl(S), { t: "punkt", p: Z, name: "Z", farbe: ORANGE, ring: true }].concat(figEl(S.p, NAMEN, LILA), figEl(S.q, ["A'", "B'", "C'"], GRUEN), figEl(q2x, ["A''", "B''", "C''"], "#2a6fdb")));
        t.tipp = "Schritt für Schritt: Erst alle drei Punkte an g spiegeln und beschriften. Dann nur noch mit A', B', C' weiterarbeiten.";
        t.erklaerung = `Nach der Spiegelung an g liegt B' bei ${P(S.q[1])}. An Z gespiegelt landet B'' bei ${P(q2x[1])}.`;
        return;
      }
    },
  };

  // ---------- Antworten prüfen ----------
  const HINWEIS = {
    koord: "Geh von 0 aus erst nach rechts, dann nach oben.",
    achse: "Zähl noch mal: Der Abstand zu g muss auf beiden Seiten gleich sein, und der Weg geht senkrecht über g.",
    zentrum: "Z muss genau in der Mitte zwischen Punkt und Spiegelpunkt liegen.",
    mitte: "Z liegt genau in der Mitte zwischen zwei gegenüberliegenden Ecken.",
    senkrecht: "Das ist noch kein rechter Winkel. Zähl die Kästchen-Treppe von g.",
    parallel: "Diese Gerade würde g irgendwo schneiden. Mach genau dieselbe Kästchen-Treppe wie g.",
    falten: "Beim Falten an dieser Linie passen die Hälften nicht aufeinander.",
    parallel4: "Gegenüberliegende Seiten müssen parallel und gleich lang sein.",
    kreis: "Zähl von M aus genau so viele Kästchen, wie der Radius lang ist.",
  };
  function check(t, a) {
    if (t.art === "selbst") return { ok: a === "ja", fast: a === "fast" };
    if (t.art === "koord") {
      const o = a || {}, sx = String(o.x == null ? "" : o.x).trim(), sy = String(o.y == null ? "" : o.y).trim();
      if (!sx || !sy) return { ok: false, leer: true };
      const x = L.parseZahl(sx), y = L.parseZahl(sy);
      if (x === t.loesung[0] && y === t.loesung[1]) return { ok: true };
      return { ok: false, hinweis: x === t.loesung[1] && y === t.loesung[0] ? "Die Zahlen stimmen, aber die Reihenfolge nicht: erst x (nach rechts), dann y (nach oben)." : x === t.loesung[0] ? "Die x-Koordinate stimmt schon." : y === t.loesung[1] ? "Die y-Koordinate stimmt schon." : "" };
    }
    if (t.art === "gitter") {
      const arr = Array.isArray(a) ? a : [];
      let richtig = t.schritte.map((s, i) => !!arr[i] && s.erlaubt.indexOf(key(arr[i])) >= 0);
      if (t.gerade) { const ok = richtig.every(Boolean) && !gleich(arr[0], arr[1]) && t.gerade.some((l) => l.indexOf(key(arr[0])) >= 0 && l.indexOf(key(arr[1])) >= 0); richtig = richtig.map(() => ok); }
      const ok = richtig.every(Boolean); let hinweis = "";
      if (!ok) { const i = richtig.indexOf(false); hinweis = t.hinw === "koord" && arr[i] && t.schritte[i].erlaubt.indexOf(arr[i][1] + "," + arr[i][0]) >= 0 ? "Du hast x und y vertauscht. Die erste Zahl geht nach rechts, die zweite nach oben." : HINWEIS[t.hinw] || ""; }
      return { ok, richtig, hinweis };
    }
    return { ok: false };
  }

  // ---------- Zeichnung mit den gesetzten Punkten ----------
  // ant: gesetzte Punkte (oder null), opt: { loesung: true zeigt die Lösung, gut: true färbt grün, attr: Attribute für das SVG }
  function gitterSvg(t, ant, opt) {
    opt = opt || {};
    const a = opt.loesung ? t.loesung : ant || [], f = opt.loesung || opt.gut ? GRUEN : "#2a6fdb", els = t.basis.slice(), da = a.filter(Boolean);
    if (opt.loesung || opt.gut) els.push(...(t.extra || []));
    const voll = t.schritte.every((_, i) => a[i]);
    if (t.verbinde === "poly" && da.length > 1) els.push({ t: "poly", p: voll ? a : da, offen: !voll, farbe: f });
    if (t.verbinde === "gerade" && a[0] && !(opt.loesung || opt.gut)) els.push({ t: "gerade", p: t.von, d: minus(a[0], t.von), name: "h", farbe: f });
    if (t.verbinde === "achse" && a[0] && a[1] && !gleich(a[0], a[1]) && !(opt.loesung || opt.gut)) els.push({ t: "gerade", p: a[0], d: minus(a[1], a[0]), farbe: f, strich: true });
    if (t.verbinde === "ergaenze" && a[0]) els.push({ t: "poly", p: [t.ab[0], a[0], t.ab[1]], offen: true, farbe: f });
    if (t.verbinde === "kreis" && a[0] && a[1] && !gleich(a[0], a[1])) els.push({ t: "kreis", m: a[0], r: Math.sqrt(q2(minus(a[1], a[0]))), farbe: f });
    const m = da.length > 2 ? mal(da.reduce(plus, [0, 0]), 1 / da.length) : null;
    a.forEach((p, i) => { if (p) els.push({ t: "punkt", p, name: t.schritte[i].name, farbe: f, ring: true, weg: m ? minus(p, m) : [0.8, 0.7] }); });
    return zeichne(t.g, els, { attr: opt.attr });
  }
  // Klick im SVG (Anteil 0 bis 1 in Breite und Höhe) in den nächsten Gitterpunkt umrechnen
  function gitterPunkt(g, ax, ay) {
    const M = masse(g), x = Math.round((ax * M.W - M.l) / K), y = Math.round(g.Y - (ay * M.H - M.o) / K);
    return [Math.max(0, Math.min(g.X, x)), Math.max(0, Math.min(g.Y, y))];
  }
  // Anteil im SVG für einen Gitterpunkt (für die Tests)
  const gitterAnteil = (g, p) => { const M = masse(g); return [M.px(p[0]) / M.W, M.py(p[1]) / M.H]; };

  function baue(t, k, modus, r) { BAU[modus](t, k, r); return t; }

  L.FIG = { MODI, baue, check, zeichne, gitterSvg, gitterPunkt, gitterAnteil, namenVon, achsenVon, zentrumVon, spiegelAchse, spiegelPunkt, FIGUREN: FIG_INFO, VIERECKE, ecken, figEl, farben: { LILA, GRUEN, ORANGE, TEXT, GRAU, ROT } };
  for (const typ of Object.keys(MODI)) if (L.TYPEN.indexOf(typ) < 0) L.TYPEN.push(typ);
})(typeof window !== "undefined" ? window : globalThis);
