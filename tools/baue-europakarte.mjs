// Baut public/europakarte.js: alle Länder Europas mit Hauptstädten als SVG-Pfade (Natural Earth 1:50 Mio.,
// gemeinfrei, über world-atlas). Jedes Land hat eine Nummer (101 bis 154), die Inhalte verweisen darauf.
// Sehr kleine Länder bekommen zusätzlich einen Kreis, damit man sie antippen kann.
// Aufruf: node tools/baue-europakarte.mjs
import fs from "node:fs";
import { createRequire } from "node:module";
import { geoConicConformal } from "d3-geo";
import * as topo from "topojson-client";
import pc from "polygon-clipping";
const require = createRequire(import.meta.url);
const welt = require("world-atlas/countries-50m.json");

// Nummer, Name in den Kartendaten, deutscher Name, Hauptstadt, Lage der Hauptstadt (Länge, Breite)
const LAENDER = [
  [101, "Germany", "Deutschland", "Berlin", 13.40, 52.52], [102, "Austria", "Österreich", "Wien", 16.37, 48.21],
  [103, "Switzerland", "Schweiz", "Bern", 7.45, 46.95], [104, "Liechtenstein", "Liechtenstein", "Vaduz", 9.52, 47.14],
  [105, "Poland", "Polen", "Warschau", 21.01, 52.23], [106, "Czechia", "Tschechien", "Prag", 14.42, 50.08],
  [107, "Slovakia", "Slowakei", "Bratislava", 17.11, 48.15], [108, "Hungary", "Ungarn", "Budapest", 19.04, 47.50],
  [111, "France", "Frankreich", "Paris", 2.35, 48.86], [112, "Belgium", "Belgien", "Brüssel", 4.35, 50.85],
  [113, "Netherlands", "Niederlande", "Amsterdam", 4.90, 52.37], [114, "Luxembourg", "Luxemburg", "Luxemburg", 6.13, 49.61],
  [115, "United Kingdom", "Vereinigtes Königreich", "London", -0.13, 51.51], [116, "Ireland", "Irland", "Dublin", -6.26, 53.35],
  [117, "Monaco", "Monaco", "Monaco", 7.42, 43.74],
  [121, "Denmark", "Dänemark", "Kopenhagen", 12.57, 55.68], [122, "Norway", "Norwegen", "Oslo", 10.75, 59.91],
  [123, "Sweden", "Schweden", "Stockholm", 18.07, 59.33], [124, "Finland", "Finnland", "Helsinki", 24.94, 60.17],
  [125, "Iceland", "Island", "Reykjavík", -21.94, 64.15], [126, "Estonia", "Estland", "Tallinn", 24.75, 59.44],
  [127, "Latvia", "Lettland", "Riga", 24.11, 56.95], [128, "Lithuania", "Litauen", "Vilnius", 25.28, 54.69],
  [131, "Spain", "Spanien", "Madrid", -3.70, 40.42], [132, "Portugal", "Portugal", "Lissabon", -9.14, 38.72],
  [133, "Andorra", "Andorra", "Andorra la Vella", 1.52, 42.51], [134, "Italy", "Italien", "Rom", 12.50, 41.90],
  [135, "San Marino", "San Marino", "San Marino", 12.45, 43.94], [136, "Vatican", "Vatikanstadt", "Vatikanstadt", 12.45, 41.90],
  [137, "Malta", "Malta", "Valletta", 14.51, 35.90], [138, "Greece", "Griechenland", "Athen", 23.73, 37.98],
  [139, "Cyprus", "Zypern", "Nikosia", 33.38, 35.17],
  [141, "Slovenia", "Slowenien", "Ljubljana", 14.51, 46.06], [142, "Croatia", "Kroatien", "Zagreb", 15.98, 45.81],
  [143, "Bosnia and Herz.", "Bosnien und Herzegowina", "Sarajevo", 18.41, 43.86], [144, "Serbia", "Serbien", "Belgrad", 20.46, 44.79],
  [145, "Montenegro", "Montenegro", "Podgorica", 19.26, 42.44], [146, "Kosovo", "Kosovo", "Pristina", 21.17, 42.66],
  [147, "Macedonia", "Nordmazedonien", "Skopje", 21.43, 42.00], [148, "Albania", "Albanien", "Tirana", 19.82, 41.33],
  [149, "Bulgaria", "Bulgarien", "Sofia", 23.32, 42.70], [150, "Romania", "Rumänien", "Bukarest", 26.10, 44.43],
  [151, "Russia", "Russland", "Moskau", 37.62, 55.76], [152, "Belarus", "Belarus", "Minsk", 27.56, 53.90],
  [153, "Ukraine", "Ukraine", "Kiew", 30.52, 50.45], [154, "Moldova", "Moldau", "Chișinău", 28.86, 47.01],
];
// Beschriftung dort, wo der Mittelpunkt außerhalb des Landes läge oder ungünstig ist
const ORT = { 122: [9.5, 61.5], 123: [15.5, 62.8], 124: [26.5, 63.5], 142: [16.2, 45.4], 151: [40, 57], 115: [-1.8, 52.8], 111: [2.5, 46.8], 138: [22, 39.4], 116: [-8, 53.2], 101: [10.3, 51], 134: [13, 42.8], 143: [17.8, 44.1], 105: [19.2, 52.1], 153: [31, 49.2], 125: [-18.5, 64.9] };
const KLEIN = [104, 117, 133, 135, 136, 137, 114]; // bekommen einen Kreis zum Antippen

const B = 640, H = 560;
const BOX = [[[-25, 33.5], [48, 33.5], [48, 71.5], [-25, 71.5], [-25, 33.5]]];
const proj = geoConicConformal().parallels([40, 64]).rotate([-12, 0]);
const r1 = (v) => Math.round(v * 10) / 10;
const polys = (g) => (g.type === "Polygon" ? [g.coordinates] : g.type === "MultiPolygon" ? g.coordinates : []);

const features = topo.feature(welt, welt.objects.countries).features;
const nachName = new Map(LAENDER.map((l) => [l[1], l]));
// Teile jenseits der Datumsgrenze (Russlands Osten) gehören nicht nach Europa: weglassen
// Ringe, die über die Datumsgrenze springen (Russland), werden erst zusammenhängend gemacht, dann zugeschnitten
const nurEuropa = (ps) => ps.map((p) => (p[0].some((q, i) => i && Math.abs(q[0] - p[0][i - 1][0]) > 180) ? p.map((r) => r.map(([x, y]) => [x < 0 ? x + 360 : x, y])) : p)).filter((p) => p[0].some((q) => q[0] > -30 && q[0] < 50));
const imAusschnitt = (f) => pc.intersection(nurEuropa(polys(f.geometry)), BOX);
// Projektion so einstellen, dass der Ausschnitt genau aufs Bild passt
proj.fitExtent([[6, 6], [B - 6, H - 6]], { type: "MultiPoint", coordinates: dicht(BOX[0], 1) });

// Punkte dicht, dann projizieren und sehr nahe Punkte weglassen (macht die Datei kleiner)
function dicht(ring, schritt = 0.5) {
  const out = [];
  for (let i = 0; i < ring.length - 1; i++) {
    const [a, b] = [ring[i], ring[i + 1]];
    const n = Math.max(1, Math.ceil(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])) / schritt));
    for (let j = 0; j < n; j++) out.push([a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n]);
  }
  out.push(ring[ring.length - 1]);
  return out;
}
function pfad(polygone, minAbstand = 0.7, rahmen = false) {
  let d = "";
  for (const poly of polygone) for (const ring of poly) {
    const pts = dicht(ring).map((p) => proj(p));
    const gut = [];
    for (const p of pts) { const l = gut[gut.length - 1]; if (!l || Math.hypot(p[0] - l[0], p[1] - l[1]) >= minAbstand) gut.push(p); }
    if (gut.length < 3) continue;
    d += "M" + gut.map((p) => r1(p[0]) + " " + r1(p[1])).join("L") + "Z";
  }
  return d;
}
const bbox = (polygone) => {
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const poly of polygone) for (const p of poly[0]) { const q = proj(p); x0 = Math.min(x0, q[0]); y0 = Math.min(y0, q[1]); x1 = Math.max(x1, q[0]); y1 = Math.max(y1, q[1]); }
  return [r1(x0), r1(y0), r1(x1), r1(y1)];
};
// Schwerpunkt einer Fläche in Kartenkoordinaten
function schwerpunkt(r) {
  let a = 0, x = 0, y = 0;
  for (let i = 0; i < r.length; i++) { const p = r[i], q = r[(i + 1) % r.length], c = p[0] * q[1] - q[0] * p[1]; a += c; x += (p[0] + q[0]) * c; y += (p[1] + q[1]) * c; }
  return [x / (3 * a), y / (3 * a)];
}
const flaeche = (ring) => Math.abs(ring.reduce((a, p, i) => { const q = ring[(i + 1) % ring.length]; return a + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;

// Nachbarn für die bunten Farben (benachbarte Länder bekommen verschiedene Farben)
const geoms = welt.objects.countries.geometries;
const nachbarn = topo.neighbors(geoms);
const laender = [], andere = [];
features.forEach((f, i) => {
  const l = nachName.get(f.properties.name);
  const p = imAusschnitt(f);
  if (!p.length) return;
  if (!l) { andere.push(...p); return; }
  // Hauptteil (größtes Polygon) für Mittelpunkt und Rahmen; Inseln weit weg zählen nicht für den Rahmen
  const haupt = p.slice().sort((a, b) => flaeche(b[0]) - flaeche(a[0]))[0];
  const bb = bbox(p.filter((q) => q === haupt || flaeche(q[0]) > flaeche(haupt[0]) * 0.02));
  const ort = ORT[l[0]] ? proj(ORT[l[0]]) : schwerpunkt(haupt[0].map((q) => proj(q)));
  laender.push({ nr: l[0], name: l[2], stadt: l[3], d: pfad(p), bbox: bb, ort: ort.map(r1), hs: proj([l[4], l[5]]).map(r1), klein: KLEIN.includes(l[0]), idx: i });
});
const fehlt = LAENDER.filter((l) => !laender.some((x) => x.nr === l[0]));
if (fehlt.length) throw new Error("fehlt: " + fehlt.map((l) => l[1]).join(", "));
// Farben: gierig, 5 Farben, Nachbarn verschieden
const farbeVon = new Map();
for (const l of laender.slice().sort((a, b) => a.nr - b.nr)) {
  const besetzt = new Set(nachbarn[l.idx].map((j) => farbeVon.get(j)).filter((x) => x !== undefined));
  let f = 0; while (besetzt.has(f)) f++;
  farbeVon.set(l.idx, f); l.farbe = f;
}
laender.forEach((l) => delete l.idx);
laender.sort((a, b) => a.nr - b.nr);
const daten = { breite: B, hoehe: H, rahmen: pfad([BOX], 0.1, true), andere: pfad(andere), laender };
const js = `// Erzeugt von tools/baue-europakarte.mjs, nicht von Hand ändern.\n// Kartendaten: Natural Earth (gemeinfrei). Länder 101 bis 154 mit Hauptstadt (hs) und Mittelpunkt (ort).\n(function (root) { root.LN_EUROPA = ${JSON.stringify(daten)}; })(typeof window !== "undefined" ? window : globalThis);\n`;
fs.writeFileSync(new URL("../public/europakarte.js", import.meta.url), js);
console.log("public/europakarte.js:", Math.round(js.length / 1024), "KB,", laender.length, "Länder");
