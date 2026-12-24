// Aufgabenarten für Erdkunde und Bio: Gradnetz, Himmelsrichtungen, Lageskizze, Labyrinth, Wegskizze, Maßstab und
// Erklär-Aufgaben zum Schreiben auf Papier. Wird nach figuren.js geladen und hängt sich dort ein (MODI und baue).
(function (root) {
  "use strict";
  const L = root.LN, FIG = L.FIG;
  const TEXT = "#2a2540", ORANGE = "#e5662a", GRUEN = "#0f9c7e", LILA = "#4b3fb0", GRAU = "#8a84a8", PAPIER = "#fffdf8";
  const SCHRIFT = `font-family="Sora, system-ui, sans-serif"`;
  const txt = (x, y, t, o) => { o = o || {}; return `<text x="${x}" y="${y}" text-anchor="${o.anker || "middle"}" font-size="${o.gr || 16}" font-weight="${o.dick || 700}" fill="${o.farbe || TEXT}" ${SCHRIFT}${o.hof === false ? "" : ` stroke="#fff" stroke-width="4" stroke-linejoin="round" paint-order="stroke"`}>${t}</text>`; };
  const svg = (w, h, inhalt, name) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${name}">${inhalt}</svg>`;
  const f1 = (v) => Math.round(v * 10) / 10;

  // ---------- Gradnetz ----------
  // Zahlen wie in tools/baue-gradkarte.mjs. Ein Punkt ist [Breite, Länge]: Norden und Osten positiv.
  const G = { cx: 220, cy: 220, r: 205, kipp: 12 }, F = { x0: 320, y0: 200, k: 2.1 };
  const rad = (g) => (g * Math.PI) / 180;
  function aufGlobus(b, l) {
    const s = Math.sin(rad(G.kipp)), c = Math.cos(rad(G.kipp)), sb = Math.sin(rad(b)), cb = Math.cos(rad(b)), cl = Math.cos(rad(l));
    return { x: G.cx + G.r * cb * Math.sin(rad(l)), y: G.cy - G.r * (c * sb - s * cb * cl), vorn: s * sb + c * cb * cl };
  }
  const aufFlach = (b, l) => ({ x: F.x0 + F.k * l, y: F.y0 - F.k * b, vorn: 1 });
  const ort = (art, b, l) => (art === "globus" ? aufGlobus(b, l) : aufFlach(b, l));
  function linie(art, punkte) { let d = "", auf = false; for (const [b, l] of punkte) { const p = ort(art, b, l); if (p.vorn < 0.01) { auf = false; continue; } d += (auf ? "L" : "M") + f1(p.x) + " " + f1(p.y); auf = true; } return d; }
  const folge = (von, bis, s) => { const o = []; for (let x = von; x <= bis; x += s) o.push(x); return o; };
  // o: { art: "globus" | "flach", punkte: [{ b, l, name, farbe }], linien: true zeigt nur Hauptlinien, zahlen: false, nur: "breite" | "laenge" }
  function gradSvg(o) {
    const art = o.art || "globus", K = root.LN_GRAD || { globus: "", flach: "" }, W = art === "globus" ? 440 : 640, H = art === "globus" ? 440 : 400;
    let s = `<rect width="${W}" height="${H}" fill="${PAPIER}"/>`;
    s += art === "globus" ? `<circle cx="${G.cx}" cy="${G.cy}" r="${G.r}" fill="#CDE9F5" stroke="#8fbfd3" stroke-width="2"/>` : `<rect x="0" y="11" width="640" height="378" fill="#CDE9F5"/>`;
    s += `<path d="${K[art]}" fill="#EDE4CC" stroke="#b5a98a" stroke-width="0.8"/>`;
    const lmax = art === "globus" ? 80 : 140;
    if (o.nur !== "laenge") for (const b of folge(-80, 80, 20)) if (b) s += `<path d="${linie(art, folge(art === "globus" ? -90 : -152, art === "globus" ? 90 : 152, 4).map((l) => [b, l]))}" fill="none" stroke="#7f8fa8" stroke-width="1.1"/>`;
    if (o.nur !== "breite") for (const l of folge(-lmax, lmax, 20)) if (l) s += `<path d="${linie(art, folge(-90, 90, 4).map((b) => [b, l]))}" fill="none" stroke="#7f8fa8" stroke-width="1.1"/>`;
    if (o.nur !== "laenge") s += `<path d="${linie(art, folge(art === "globus" ? -90 : -152, art === "globus" ? 90 : 152, 3).map((l) => [0, l]))}" fill="none" stroke="#c0392b" stroke-width="2.6"/>`;
    if (o.nur !== "breite") s += `<path d="${linie(art, folge(-90, 90, 3).map((b) => [b, 0]))}" fill="none" stroke="${LILA}" stroke-width="2.6"/>`;
    if (o.zahlen !== false) {
      // Zahlen ohne N, S, W, O: welche Seite es ist, gehört zur Aufgabe
      if (o.nur !== "laenge") for (const b of [-60, -40, -20, 20, 40, 60]) { const p = art === "globus" ? aufGlobus(b, 0) : { x: 18, y: aufFlach(b, 0).y }; s += txt(f1(p.x + (art === "globus" ? 0 : 0)), f1(p.y + 4), Math.abs(b) + "°", { gr: 12, farbe: "#c0392b" }); }
      if (o.nur !== "breite") for (const l of art === "globus" ? [-60, -40, -20, 20, 40, 60] : folge(-140, 140, 20)) if (l) { const p = ort(art, 0, l); s += txt(f1(p.x), f1(p.y + 4), Math.abs(l) + "°", { gr: 12, farbe: LILA }); }
      if (o.nur !== "laenge" || o.nur !== "breite") { const p = ort(art, 0, 0); s += txt(f1(p.x), f1(p.y + 4), "0°", { gr: 12 }); }
    }
    for (const p of o.punkte || []) { const q = ort(art, p.b, p.l), fa = p.farbe || ORANGE; s += `<circle cx="${f1(q.x)}" cy="${f1(q.y)}" r="7" fill="${fa}" stroke="#fff" stroke-width="2.5"/>` + txt(f1(q.x + 15), f1(q.y - 9), p.name, { gr: 20, farbe: fa }); }
    return svg(W, H, s + (o.mehr || ""), "Gradnetz der Erde");
  }
  const koord = (b, l) => `${Math.abs(b)}° ${b > 0 ? "N" : "S"} / ${Math.abs(l)}° ${l > 0 ? "O" : "W"}`;
  const breite = (b) => `${Math.abs(b)}° ${b > 0 ? "nach Norden" : "nach Süden"}`, laenge = (l) => `${Math.abs(l)}° ${l > 0 ? "nach Osten" : "nach Westen"}`;
  function gradPunkt(r) {
    const art = r.f() < 0.6 ? "globus" : "flach";
    for (;;) {
      const b = r.pick([20, 40, 60]) * (r.f() < 0.5 ? -1 : 1), l = r.pick([20, 40, 60]) * (r.f() < 0.5 ? -1 : 1);
      if (Math.abs(b) !== Math.abs(l)) return { art, b, l };
    }
  }
  const GRAD_TIPP = "Zuerst die Breite: Wie weit vom Äquator (rot) nach Norden oder Süden? Dann die Länge: Wie weit vom Nullmeridian (lila) nach Westen oder Osten?";
  const gradErkl = (b, l) => `Vom Äquator ${breite(b)}, vom Nullmeridian ${laenge(l)}: ${koord(b, l)}. Die Breite steht immer zuerst.`;
  const gradFalsch = (b, l) => [[-b, l], [b, -l], [Math.abs(l) * Math.sign(b), Math.abs(b) * Math.sign(l)]];

  // ---------- Himmelsrichtungen ----------
  const RICHT = [["Norden", 0, -1], ["Nordosten", 1, -1], ["Osten", 1, 0], ["Südosten", 1, 1], ["Süden", 0, 1], ["Südwesten", -1, 1], ["Westen", -1, 0], ["Nordwesten", -1, -1]];
  const KURZ = ["N", "NO", "O", "SO", "S", "SW", "W", "NW"];
  function rose(cx, cy, r, o) {
    o = o || {}; let s = "";
    for (let i = 0; i < 8; i++) { const gr = i % 2 ? 0.62 : 1, w = i * 45; s += `<g transform="translate(${cx} ${cy}) rotate(${w})"><path d="M0 ${-r * gr} L${r * 0.13} ${-r * 0.2} L0 0 Z" fill="${i === 0 ? "#F2773A" : i % 2 ? "#cfc8f3" : "#8C7BEA"}"/><path d="M0 ${-r * gr} L${-r * 0.13} ${-r * 0.2} L0 0 Z" fill="${i === 0 ? "#c95b26" : i % 2 ? "#b5abeb" : "#6b5bd6"}"/></g>`; }
    if (o.namen) for (const i of o.namen) { const [, dx, dy] = RICHT[i], n = Math.hypot(dx, dy), a = r * (i % 2 ? 0.86 : 1.2); s += txt(f1(cx + (dx / n) * a), f1(cy + (dy / n) * a + 6), KURZ[i], { gr: o.gr || 18 }); }
    return s;
  }
  const norden = (x, y) => `<path d="M${x} ${y - 26} L${x + 9} ${y} L${x} ${y - 6} L${x - 9} ${y} Z" fill="${ORANGE}"/>` + txt(x, y + 18, "N", { gr: 17 });

  // Kleine Bilder für Karten und Skizzen, jeweils um (0|0) gezeichnet
  const DING = {
    kirche: { nom: "die Kirche", dat: "der Kirche", kurz: "Kirche", z: `<rect x="-4" y="-6" width="24" height="20" fill="#e9d9b8" stroke="${TEXT}" stroke-width="1.6"/><path d="M-4 -6 L8 -16 L20 -6 Z" fill="#c0584a" stroke="${TEXT}" stroke-width="1.6"/><rect x="-18" y="-16" width="14" height="30" fill="#f3e8cf" stroke="${TEXT}" stroke-width="1.6"/><path d="M-20 -16 L-11 -32 L-2 -16 Z" fill="#c0584a" stroke="${TEXT}" stroke-width="1.6"/><path d="M-11 -42 V-32 M-15 -38 H-7" stroke="${TEXT}" stroke-width="2"/>` },
    wald: { nom: "der Wald", dat: "dem Wald", kurz: "Wald", z: [[-16, 4], [0, -6], [15, 5]].map(([x, y]) => `<path d="M${x} ${y - 22} L${x + 12} ${y + 6} H${x - 12} Z" fill="#4d9a5b" stroke="#2f6b3b" stroke-width="1.5"/><rect x="${x - 2.5}" y="${y + 6}" width="5" height="7" fill="#7a5a3a"/>`).join("") },
    see: { nom: "der See", dat: "dem See", kurz: "See", z: `<path d="M-26 0 Q-22 -16 -2 -12 Q22 -18 27 0 Q24 15 2 12 Q-22 16 -26 0 Z" fill="#8fd0ea" stroke="#3d8fb3" stroke-width="2"/><path d="M-12 -1 q5 -4 10 0 t10 0" fill="none" stroke="#fff" stroke-width="2"/>` },
    schule: { nom: "die Schule", dat: "der Schule", kurz: "Schule", z: `<rect x="-24" y="-12" width="48" height="26" fill="#f0c987" stroke="${TEXT}" stroke-width="1.6"/><path d="M-26 -12 H26 L18 -22 H-18 Z" fill="#a9583f" stroke="${TEXT}" stroke-width="1.6"/>` + [-18, -8, 8, 18].map((x) => `<rect x="${x - 3}" y="-6" width="6" height="7" fill="#fff" stroke="${TEXT}" stroke-width="1"/>`).join("") + `<rect x="-4" y="2" width="8" height="12" fill="#7a5a3a"/>` },
    burg: { nom: "die Burg", dat: "der Burg", kurz: "Burg", z: `<path d="M-24 14 V-20 h6 v5 h5 v-5 h6 v14 h14 v-14 h6 v5 h5 v-5 h6 v34 Z" fill="#cfc9d8" stroke="${TEXT}" stroke-width="1.7" stroke-linejoin="round"/><path d="M-5 14 V4 a5 5 0 0 1 10 0 V14 Z" fill="#6d5a48"/>` },
    spielplatz: { nom: "der Spielplatz", dat: "dem Spielplatz", kurz: "Spielplatz", z: `<path d="M-22 14 L-14 -18 L-6 14 M10 14 L18 -18 L26 14 M-14 -18 H18" fill="none" stroke="#c95b26" stroke-width="3" stroke-linecap="round"/><path d="M-3 -18 V4 M9 -18 V4" stroke="${TEXT}" stroke-width="1.6"/><rect x="-6" y="4" width="18" height="4" rx="2" fill="#8C7BEA"/>` },
    wiese: { nom: "die Hundewiese", dat: "der Hundewiese", kurz: "Hundewiese", z: `<ellipse cx="0" cy="4" rx="28" ry="13" fill="#b9de8e" stroke="#7fb055" stroke-width="1.6"/><path d="M-8 2 h16 M-10 -1 a3 3 0 1 1 3 3 a3 3 0 1 1 -3 3 M10 -1 a3 3 0 1 0 -3 3 a3 3 0 1 0 3 3" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none"/>` },
    bahnhof: { nom: "der Bahnhof", dat: "dem Bahnhof", kurz: "Bahnhof", z: `<rect x="-22" y="-14" width="44" height="22" rx="6" fill="#d9475c" stroke="${TEXT}" stroke-width="1.6"/><rect x="-16" y="-9" width="9" height="8" fill="#fff"/><rect x="-3" y="-9" width="9" height="8" fill="#fff"/><rect x="10" y="-9" width="7" height="8" fill="#fff"/><path d="M-28 14 H28" stroke="${TEXT}" stroke-width="3"/><circle cx="-12" cy="10" r="4" fill="${TEXT}"/><circle cx="12" cy="10" r="4" fill="${TEXT}"/>` },
  };
  const ding = (id, x, y, name) => `<g transform="translate(${x} ${y})">${DING[id].z}</g>` + (name === false ? "" : txt(x, y + 33, DING[id].kurz, { gr: 14 }));
  const LK = { dx: 98, dy: 84, x: 116, y: 62 };
  function lageBild(orte, mehr) { return svg(640, 440, `<rect width="640" height="440" rx="12" fill="#eef6e2"/>${mehr || ""}${orte.map((o) => ding(o.id, LK.x + o.c[0] * LK.dx, LK.y + o.c[1] * LK.dy)).join("")}<g><rect x="588" y="8" width="44" height="58" rx="8" fill="#fff" opacity=".85"/>${norden(610, 40)}</g>`, "Lageskizze"); }
  // Ein Ort in der Mitte, vier weitere genau in verschiedenen Himmelsrichtungen
  function lageErzeuge(r) {
    const mitte = [2, 2], ids = r.sample(Object.keys(DING), 5), ri = r.sample([0, 1, 2, 3, 4, 5, 6, 7], 4), belegt = [];
    const orte = [{ id: ids[0], c: mitte, ri: -1 }];
    ri.forEach((i, k) => { const [, dx, dy] = RICHT[i], n = r.int(1, 2); const c = [mitte[0] + dx * n, mitte[1] + dy * n]; belegt.push(c.join()); orte.push({ id: ids[k + 1], c, ri: i }); });
    return orte;
  }
  const vom = (d) => ("von " + d.dat).replace("von dem ", "vom "), beim = (d) => ("bei " + d.dat).replace("bei dem ", "beim "), zum = (d) => ("zu " + d.dat).replace("zu dem ", "zum ").replace("zu der ", "zur ");
  const gross = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  // ---------- Labyrinth ----------
  const LW = 5, LH = 4, WORTE = ["KARTE", "ATLAS", "PFOTE", "BANANE", "KNOCHEN", "SCHATZ", "PIRAT", "INSEL", "WELPE", "TURM", "MOND", "WOLKE"];
  function labBild(buchst, weg, mit) {
    const X = (c) => 70 + c[0] * 100, Y = (c) => 55 + c[1] * 92; let s = `<rect width="640" height="400" rx="12" fill="${PAPIER}"/>`;
    for (let y = 0; y < LH; y++) for (let x = 0; x < LW; x++) for (const [dx, dy] of [[1, 0], [0, 1], [1, 1], [-1, 1]]) { const a = x + dx, b = y + dy; if (a >= 0 && a < LW && b < LH) s += `<line x1="${X([x, y])}" y1="${Y([x, y])}" x2="${X([a, b])}" y2="${Y([a, b])}" stroke="#cfc8e8" stroke-width="2"/>`; }
    if (mit) s += `<path d="M${weg.map((c) => X(c) + " " + Y(c)).join("L")}" fill="none" stroke="${ORANGE}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" opacity=".7"/>`;
    for (let y = 0; y < LH; y++) for (let x = 0; x < LW; x++) { const st = x === weg[0][0] && y === weg[0][1], auf = mit && weg.some((c) => c[0] === x && c[1] === y); s += `<rect x="${X([x, y]) - 19}" y="${Y([x, y]) - 19}" width="38" height="38" rx="9" fill="${st ? "#F2773A" : auf ? "#ffd9c4" : "#fff"}" stroke="${st ? "#c95b26" : "#8C7BEA"}" stroke-width="2.4"/>` + txt(X([x, y]), Y([x, y]) + 8, buchst[y * LW + x], { gr: 22, farbe: st ? "#fff" : TEXT, hof: false }); }
    return svg(640, 400, s + rose(570, 200, 46, { namen: [0, 2, 4, 6], gr: 16 }), "Buchstaben-Labyrinth");
  }

  // ---------- Maßstab ----------
  const zt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");
  const MASS = [10000, 25000, 50000, 100000, 200000, 500000, 1000000, 2000000, 10000000];
  const inEcht = (cm) => (cm >= 100000 ? { v: cm / 100000, e: "km" } : { v: cm / 100, e: "m" });

  const MODI = {
    grad: ["grad-wahl", "grad-finden", "grad-bauen"],
    richtung: ["richtung-wahl", "richtung-kopf"],
    lagekarte: ["lagekarte-wahl", "lagekarte-ort"],
    labyrinth: ["labyrinth"],
    skizze: ["skizze"],
    massstab: ["massstab-eins", "massstab-strecke"],
    erklaere: ["erklaere"],
  };
  const BAU = {
    "grad-wahl": (t, k, r) => {
      const { art, b, l } = gradPunkt(r);
      Object.assign(t, { art: "wahl", frage: "Wo liegt der Punkt P?", text: "", optionen: r.shuffle([[b, l]].concat(gradFalsch(b, l))).map((p) => koord(p[0], p[1])), loesung: koord(b, l), geo: { b, l } });
      t.bild = gradSvg({ art, punkte: [{ b, l, name: "P" }] }); t.tipp = GRAD_TIPP; t.erklaerung = gradErkl(b, l);
    },
    "grad-finden": (t, k, r) => {
      const { art, b, l } = gradPunkt(r), orte = r.shuffle([[b, l]].concat(gradFalsch(b, l))), n = "ABCD";
      Object.assign(t, { art: "wahl", frage: `Welcher Punkt liegt bei ${koord(b, l)}?`, text: "", optionen: n.split(""), loesung: n[orte.findIndex((p) => p[0] === b && p[1] === l)], geo: { b, l, orte } });
      t.bild = gradSvg({ art, punkte: orte.map((p, i) => ({ b: p[0], l: p[1], name: n[i] })) }); t.tipp = GRAD_TIPP;
      t.erklaerung = `${gradErkl(b, l).replace(/: .*$/, "")}: Dort liegt ${t.loesung}. Die erste Zahl ist immer die Breite.`;
    },
    "grad-bauen": (t, k, r) => {
      const { art, b, l } = gradPunkt(r), z = [20, 40, 60].find((x) => x !== Math.abs(b) && x !== Math.abs(l));
      const loesung = [String(Math.abs(b)), b > 0 ? "N" : "S", String(Math.abs(l)), l > 0 ? "O" : "W"];
      Object.assign(t, { art: "luecke", frage: "Schreib auf, wo P liegt.", teile: ["P liegt bei ", null, "° ", null, " / ", null, "° ", null], loesung, bank: r.shuffle([Math.abs(b), Math.abs(l), z].map(String)).concat(["N", "S", "W", "O"]), geo: { b, l } });
      t.bild = gradSvg({ art, punkte: [{ b, l, name: "P" }] }); t.tipp = GRAD_TIPP; t.erklaerung = gradErkl(b, l);
    },
    "richtung-wahl": (t, k, r) => {
      const i = r.int(0, 7), rest = [(i + 4) % 8, (i + 1) % 8, (i + 7) % 8];
      Object.assign(t, { art: "wahl", frage: "In welche Himmelsrichtung zeigt der Pfeil?", text: "", optionen: r.shuffle([i].concat(rest)).map((j) => RICHT[j][0]), loesung: RICHT[i][0], geo: { i } });
      t.bild = svg(400, 300, `<rect width="400" height="300" rx="12" fill="${PAPIER}"/><circle cx="200" cy="158" r="112" fill="#eef7fb" stroke="#8fbfd3" stroke-width="2"/>${norden(200, 38)}<g transform="translate(200 158) rotate(${i * 45})"><path d="M0 60 V-62" stroke="${LILA}" stroke-width="11" stroke-linecap="round"/><path d="M0 -98 L24 -56 H-24 Z" fill="${LILA}"/></g>`, "Pfeil im Kreis, Norden ist oben");
      t.tipp = "Norden ist oben. Im Uhrzeigersinn: Nie Ohne Seife Waschen. Dazwischen liegen die Nebenrichtungen, Norden und Süden kommen im Namen immer zuerst.";
      t.erklaerung = `Der Pfeil zeigt nach ${RICHT[i][0]}, kurz ${KURZ[i]}.` + (i % 2 ? " Bei den Nebenrichtungen steht Nord oder Süd immer vorn: Nordwest, nie Westnord." : "");
    },
    "richtung-kopf": (t, k, r) => {
      const i = r.int(0, 7), v = r.int(0, 2); let ziel, frage, erkl;
      if (v === 0) { ziel = (i + 4) % 8; frage = `Welche Himmelsrichtung liegt genau gegenüber von ${RICHT[i][0]}?`; erkl = `Gegenüber von ${RICHT[i][0]} liegt ${RICHT[ziel][0]}. Bei Nebenrichtungen drehen sich beide Teile um.`; }
      else if (v === 1) { const g = i - (i % 2), re = r.f() < 0.5; ziel = (g + (re ? 2 : 6)) % 8; frage = `Du schaust nach ${RICHT[g][0]} und machst eine Vierteldrehung nach ${re ? "rechts" : "links"}. Wohin schaust du jetzt?`; erkl = `Von ${RICHT[g][0]} eine Vierteldrehung nach ${re ? "rechts (im Uhrzeigersinn)" : "links (gegen den Uhrzeigersinn)"}: Du schaust nach ${RICHT[ziel][0]}.`; t.geo = { v, i: g, re, ziel }; }
      else { ziel = i % 2 ? i : (i + 1) % 8; const a = [(ziel + 7) % 8, (ziel + 1) % 8]; frage = `Welche Himmelsrichtung liegt genau zwischen ${RICHT[a[0]][0]} und ${RICHT[a[1]][0]}?`; erkl = `Dazwischen liegt ${RICHT[ziel][0]}. Nord oder Süd steht im Namen immer vorn.`; t.geo = { v, a, ziel }; }
      if (v === 0) t.geo = { v, i, ziel };
      const falsch = [0, 1, 2, 3, 4, 5, 6, 7].filter((j) => j !== ziel && j % 2 === ziel % 2);
      Object.assign(t, { art: "wahl", frage, text: "", optionen: r.shuffle([ziel].concat(falsch)).map((j) => RICHT[j][0]), loesung: RICHT[ziel][0] });
      t.tipp = "Mal dir schnell ein Kreuz aufs Papier: N oben, O rechts, S unten, W links."; t.erklaerung = erkl;
    },
    "lagekarte-wahl": (t, k, r) => {
      const orte = lageErzeuge(r), z = orte[r.int(1, 4)], von = DING[orte[0].id], zu = DING[z.id], i = z.ri;
      Object.assign(t, { art: "wahl", frage: `In welcher Richtung liegt ${zu.nom} ${vom(von)} aus?`, text: "", optionen: r.shuffle([i, (i + 4) % 8, (i + 1) % 8, (i + 7) % 8]).map((j) => "im " + RICHT[j][0]), loesung: "im " + RICHT[i][0], geo: { orte, z: orte.indexOf(z) } });
      t.bild = lageBild(orte); t.tipp = `Stell dich in Gedanken ${zum(von)}. Norden ist oben. Wohin musst du schauen?`;
      t.erklaerung = `${gross(zu.nom)} liegt im ${RICHT[i][0]} ${vom(von)}. Von wo aus du schaust, ist wichtig: Umgekehrt liegt ${von.nom} im ${RICHT[(i + 4) % 8][0]} ${vom(zu)}.`;
    },
    "lagekarte-ort": (t, k, r) => {
      const orte = lageErzeuge(r), z = orte[r.int(1, 4)], von = DING[orte[0].id];
      Object.assign(t, { art: "wahl", frage: `Du stehst ${beim(von)} und gehst nach ${RICHT[z.ri][0]}. Wo kommst du an?`, text: "", optionen: r.shuffle(orte.slice(1).map((o) => DING[o.id].kurz)), loesung: DING[z.id].kurz, geo: { orte, z: orte.indexOf(z) } });
      t.bild = lageBild(orte); t.tipp = "Such zuerst deinen Startpunkt. Dann: Norden oben, Osten rechts, Süden unten, Westen links.";
      t.erklaerung = `${gross(vom(von))} nach ${RICHT[z.ri][0]}: Dort liegt ${DING[z.id].nom}.`;
    },
    labyrinth: (t, k, r) => {
      let wort = r.pick(WORTE), weg = null;
      for (let v = 0; v < 400 && !weg; v++) {
        const w = [[r.int(0, LW - 1), r.int(0, LH - 1)]];
        while (w.length < wort.length) { const c = w[w.length - 1], n = r.shuffle(RICHT.map(([, dx, dy]) => [c[0] + dx, c[1] + dy])).find((p) => p[0] >= 0 && p[0] < LW && p[1] >= 0 && p[1] < LH && !w.some((q) => q[0] === p[0] && q[1] === p[1])); if (!n) break; w.push(n); }
        if (w.length === wort.length) weg = w;
      }
      const buchst = []; for (let i = 0; i < LW * LH; i++) buchst.push(r.pick("ABDEFGHIKLMNOPRSTUVZ".split("")));
      weg.forEach((c, i) => { buchst[c[1] * LW + c[0]] = wort[i]; });
      const schritte = weg.slice(1).map((c, i) => RICHT.findIndex(([, dx, dy]) => dx === c[0] - weg[i][0] && dy === c[1] - weg[i][1]));
      const loesung = wort.charAt(0) + wort.slice(1).toLowerCase();
      Object.assign(t, { art: "schreiben", frage: "Folge den Himmelsrichtungen. Wie heißt das Zauberwort?", text: `Start beim orangen Feld. Dann: ${schritte.map((i) => KURZ[i]).join(", ")}.`, loesung, auch: [], andere: WORTE.filter((x) => x !== wort).map((x) => x.charAt(0) + x.slice(1).toLowerCase()), anfang: loesung.charAt(0), geo: { weg, buchst, schritte } });
      t.bild = labBild(buchst, weg, false); t.loesungBild = labBild(buchst, weg, true);
      t.tipp = `NO heißt Nordosten, also schräg nach rechts oben. Der erste Schritt geht nach ${RICHT[schritte[0]][0]}.`;
      t.erklaerung = `Der Weg führt über ${wort.split("").join(", ")}. Das Zauberwort heißt ${loesung}.`;
    },
    skizze: (t, k, r) => {
      const links = r.f() < 0.5, ost = r.f() < 0.5, s = links ? -1 : 1, e = ost ? 1 : -1, start = r.pick(["einer Hütte", "einem Hochsitz", "einem Parkplatz"]), marke = r.pick(["einem großen Stein", "einer Bank", "einem hohlen Baum"]);
      const X0 = 320 - e * 50 - s * 30, X1 = X0 + s * 110, X2 = X1 + e * 170;
      Object.assign(t, { art: "selbst", frage: "Zeichne zu dieser Wegbeschreibung eine Wegskizze.", text: "" });
      t.papier = { material: [], schritte: [`Du startest bei ${start}. Geh etwa hundert Schritte nach Norden, bis zu ${marke}.`, `Dort biegst du ab und folgst dem Weg nach ${links ? "Nordwesten" : "Nordosten"}, bis du auf einen Bach triffst.`, `Geh am Bach entlang nach ${ost ? "Osten" : "Westen"}, bis zu einer Brücke.`, "Geh über die Brücke und folge der Straße nach Norden bis ins Dorf."] };
      const punkt = (x, y, n, a) => `<circle cx="${x}" cy="${y}" r="7" fill="${ORANGE}" stroke="#fff" stroke-width="2"/>` + txt(x + (a || 1) * 16, y + 6, n, { anker: (a || 1) > 0 ? "start" : "end", gr: 16 });
      t.loesungBild = svg(640, 430, `<rect width="640" height="430" rx="12" fill="#eef6e2"/><path d="M0 196 Q160 176 320 192 T640 186" fill="none" stroke="#8fd0ea" stroke-width="20"/>${norden(604, 44)}`
        + `<path d="M${X0} 400 V310 L${X1} 212 H${X2} V60" fill="none" stroke="${ORANGE}" stroke-width="5" stroke-dasharray="11 8" stroke-linejoin="round"/><rect x="${X2 - 13}" y="172" width="26" height="36" fill="#a9825a" stroke="#6d5a48" stroke-width="2"/>`
        + `<g transform="translate(${X2 - 40} 44)"><path d="M-14 12 V-4 L0 -16 L14 -4 V12 Z" fill="#f0c987" stroke="${TEXT}" stroke-width="2"/></g><g transform="translate(${X2 + 40} 40)"><path d="M-14 12 V-4 L0 -16 L14 -4 V12 Z" fill="#f3b7a6" stroke="${TEXT}" stroke-width="2"/></g>`
        + punkt(X0, 400, "Start", -s) + punkt(X0, 310, "abbiegen", -s) + txt(X2 + e * 22, 238, "Brücke", { anker: ost ? "start" : "end" }) + txt(X1 - e * 60, 176, "Bach", { farbe: "#2f7f9f" }) + txt(X2, 90 - 66 + 4, "Dorf", { gr: 17 }), "Lösung: Wegskizze");
      t.liste = ["Norden ist oben, und ich habe einen Pfeil mit N gezeichnet.", "Der erste Weg geht gerade nach oben.", `Danach geht es schräg nach ${links ? "links" : "rechts"} oben bis zum Bach.`, `Am Bach geht es nach ${ost ? "rechts" : "links"} bis zur Brücke.`, "Von der Brücke geht es gerade nach oben ins Dorf.", "Bach, Brücke und Dorf sind beschriftet."];
      t.tipp = "Zeichne zuerst den Nordpfeil. Fang unten auf dem Blatt an, denn du gehst meistens nach Norden.";
      t.erklaerung = "In einer Wegskizze ist Norden oben. Wichtig sind nur der Weg, die Abzweigungen und auffällige Punkte. Schön malen musst du nicht.";
    },
    "massstab-eins": (t, k, r) => {
      const m = r.pick(MASS), e = inEcht(m);
      Object.assign(t, { art: "zahl", frage: `Wie lang ist 1 cm auf der Karte in Wirklichkeit?`, text: `Maßstab 1 : ${zt(m)}`, loesung: e.v, einheit: e.e, toleranz: 0, geo: { m, cm: 1 } });
      t.tipp = "1 cm auf der Karte sind so viele Zentimeter in echt, wie hinter dem Doppelpunkt stehen. Zwei Nullen weg: Meter. Fünf Nullen weg: Kilometer.";
      t.erklaerung = `1 cm sind ${zt(m)} cm in Wirklichkeit. Das sind ${zt(m / 100)} m` + (m >= 100000 ? ` oder ${zt(m / 100000)} km.` : ".");
    },
    "massstab-strecke": (t, k, r) => {
      const m = r.pick(MASS.filter((x) => x >= 100000)), cm = r.int(2, 8), v = (m / 100000) * cm;
      Object.assign(t, { art: "zahl", frage: "Wie weit ist das in Wirklichkeit?", text: `Auf der Karte misst du ${cm} cm. Der Maßstab ist 1 : ${zt(m)}.`, loesung: v, einheit: "km", toleranz: 0, geo: { m, cm } });
      t.tipp = "Rechne zuerst aus, wie viele Kilometer 1 cm ist. Dann mal nehmen.";
      t.erklaerung = `1 cm sind ${zt(m / 100000)} km. ${cm} · ${zt(m / 100000)} km = ${zt(v)} km.`;
    },
    // Offene Frage wie in der Arbeit: auf Papier schreiben, dann mit den wichtigen Punkten vergleichen
    erklaere: (t, k) => {
      Object.assign(t, { art: "selbst", schreibt: true, frage: k.frage, text: "" });
      t.papier = { material: [], schritte: ["Schreib deine Antwort in ganzen Sätzen auf ein Blatt, wie in der Arbeit.", k.hilfe || "Benutze die Fachwörter und begründe mit «weil» oder «damit»."] };
      t.liste = k.punkte.slice(); t.muster = k.muster;
      t.tipp = k.tipp || "Überleg zuerst: Welche Fachwörter gehören dazu? Schreib sie als Stichpunkte an den Rand.";
      t.erklaerung = "So kann die Antwort klingen: " + k.muster;
    },
  };
  Object.assign(FIG.MODI, MODI);
  for (const typ of Object.keys(MODI)) if (L.TYPEN.indexOf(typ) < 0) L.TYPEN.push(typ);
  const alt = FIG.baue;
  FIG.baue = (t, k, modus, r) => { if (!BAU[modus]) return alt(t, k, modus, r); BAU[modus](t, k, r); return t; };
  root.LN_ORT = { MODI, RICHT, KURZ, gradSvg, aufGlobus, aufFlach, koord, rose, norden, ding, lageBild, txt, svg, DING };
})(typeof window !== "undefined" ? window : globalThis);
