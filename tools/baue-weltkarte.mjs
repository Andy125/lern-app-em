// Baut public/weltkarte.js: eine Weltkarte (Natural Earth, Europa in der Mitte) mit den sieben Kontinenten
// und fünf Meeresgebieten als SVG-Pfade. Jedes Gebiet hat eine Nummer, die Inhalte verweisen darauf.
// Aufruf: node tools/baue-weltkarte.mjs   (nur nötig, wenn sich die Karte ändern soll)
// Daten: Natural Earth 1:110 Mio. (gemeinfrei) über world-atlas; Kontinent je Land nach world-countries.
import fs from "node:fs";
import { createRequire } from "node:module";
import { geoNaturalEarth1 } from "d3-geo";
import * as topo from "topojson-client";
import pc from "polygon-clipping";
const require = createRequire(import.meta.url);
const welt = require("world-atlas/countries-110m.json");
const laender = require("world-countries");

const B = 640, H = 330;
const proj = geoNaturalEarth1().fitExtent([[4, 4], [B - 4, H - 4]], { type: "Sphere" });
const r1 = (v) => Math.round(v * 10) / 10;

// Kontinente: Nummern 1 bis 7
const K = { Asien: 1, Afrika: 2, Nordamerika: 3, Suedamerika: 4, Antarktis: 5, Europa: 6, Australien: 7 };
const nachNummer = new Map(laender.map((c) => [String(c.ccn3).padStart(3, "0"), c]));
const nachName = { Kosovo: "Europa", "N. Cyprus": "Asien", Somaliland: "Afrika" };
function kontinent(f) {
  if (nachName[f.properties.name]) return nachName[f.properties.name];
  const c = nachNummer.get(f.id);
  if (!c) return null;
  if (c.region === "Antarctic") return c.cca3 === "ATA" ? "Antarktis" : null; // Kerguelen u. ä. weglassen
  if (c.region === "Americas") return c.subregion === "South America" ? "Suedamerika" : "Nordamerika";
  if (c.region === "Oceania") return "Australien";
  if (c.region === "Africa") return "Afrika";
  if (c.region === "Europe") return "Europa";
  if (c.region === "Asia") return "Asien";
  return null;
}
const polys = (g) => (g.type === "Polygon" ? [g.coordinates] : g.type === "MultiPolygon" ? g.coordinates : []);
const box = (x0, y0, x1, y1) => [[[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]]];
// Polygone, die über die Datumsgrenze (180°) ragen, an ihr zerschneiden und den Rest auf die andere Seite legen
const verschiebe = (p, dx) => p.map((ring) => ring.map(([x, y]) => [x + dx, y]));
function anDatumsgrenze(liste) {
  const out = [];
  for (let p of liste) {
    // Ein Ring, der an der Datumsgrenze von +180 nach -180 springt, wird erst zusammenhängend gemacht
    const springt = p[0].some((q, i) => i && Math.abs(q[0] - p[0][i - 1][0]) > 180);
    if (springt && Math.min(...p[0].map((q) => q[1])) > -60) p = p.map((ring) => ring.map(([x, y]) => [x < 0 ? x + 360 : x, y]));
    const xs = p[0].map((q) => q[0]);
    if (Math.max(...xs) <= 180 && Math.min(...xs) >= -180) { out.push(p); continue; }
    out.push(...pc.intersection(p, box(-180, -90, 180, 90)));
    out.push(...pc.intersection(verschiebe(p, -360), box(-180, -90, 180, 90)));
    out.push(...pc.intersection(verschiebe(p, 360), box(-180, -90, 180, 90)));
  }
  return out;
}
const sammlung = Object.fromEntries(Object.keys(K).map((k) => [k, []]));
const fehlend = [];
for (const f of topo.feature(welt, welt.objects.countries).features) {
  const k = kontinent(f);
  const p = anDatumsgrenze(polys(f.geometry));
  if (f.properties.name === "Russia") {
    // Grenze Europa/Asien grob am Ural (60° Ost)
    sammlung.Europa.push(...pc.intersection(p, box(19, 0, 60, 90)));
    sammlung.Asien.push(...pc.difference(p, box(19, 0, 60, 90)));
    continue;
  }
  if (f.properties.name === "France") {
    // Französisch-Guayana liegt in Südamerika
    sammlung.Suedamerika.push(...pc.intersection(p, box(-60, -5, -45, 10)));
    sammlung.Europa.push(...pc.difference(p, box(-60, -5, -45, 10)));
    continue;
  }
  if (f.properties.name === "Indonesia") {
    // Westneuguinea gehört zur Insel Neuguinea und damit zu Australien und Ozeanien
    sammlung.Australien.push(...pc.intersection(p, box(130, -15, 180, 5)));
    sammlung.Asien.push(...pc.difference(p, box(130, -15, 180, 5)));
    continue;
  }
  if (!k) { fehlend.push(f.properties.name); continue; }
  sammlung[k].push(...p);
}
if (fehlend.length) console.log("ohne Kontinent (weggelassen):", fehlend.join(", "));

// Ringe dichter machen (gerade Linien in Länge/Breite werden auf der Karte zu Kurven) und projizieren
function dicht(ring, schritt = 2) {
  const out = [];
  for (let i = 0; i < ring.length - 1; i++) {
    const [a, b] = [ring[i], ring[i + 1]];
    const n = Math.max(1, Math.ceil(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])) / schritt));
    for (let j = 0; j < n; j++) out.push([a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n]);
  }
  out.push(ring[ring.length - 1]);
  return out;
}
function pfad(polygone, schritt) {
  let d = "";
  for (const poly of polygone) for (const ring of poly) {
    const pts = (schritt ? dicht(ring, schritt) : ring).map((p) => proj([Math.max(-180, Math.min(180, p[0])), Math.max(-90, Math.min(90, p[1]))]));
    let letzter = "";
    d += pts.map((p, i) => { const s = r1(p[0]) + " " + r1(p[1]); if (s === letzter) return ""; letzter = s; return (i ? "L" : "M") + s; }).join("") + "Z";
  }
  return d;
}
const land = Object.entries(K).map(([name, nr]) => ({ nr, d: pfad(pc.union(...sammlung[name].map((p) => [p]))) }));

// Meeresgebiete: Nummern 11 bis 15. Grenzen in Länge/Breite; das Land liegt darüber und verdeckt die Ränder.
// Grenze Pazifik/Atlantik quer durch Amerika (Breite, Länge), immer auf dem Land
const AMERIKA = [[-60, -67], [-56, -67], [-50, -70], [-40, -70], [-30, -66], [-20, -66], [-10, -70], [0, -75], [5, -74], [8, -78], [10, -84], [15, -88], [20, -100], [25, -103], [30, -105], [40, -100], [66, -100]];
const amerikaWest = AMERIKA.map(([b, l]) => [l, b]);
const meer = {
  // Pazifik zweimal: links und rechts auf der Karte
  11: [[[-180, -60], ...amerikaWest, [-180, 66], [-180, -60]], [[147, -60], [180, -60], [180, 66], [120, 66], [120, 30], [105, 30], [105, -10], [147, -10], [147, -60]]],
  12: [[...amerikaWest, [40, 66], [40, 46], [20, 46], [20, -60], [-67, -60]]], // Atlantik
  13: [[[20, -60], [147, -60], [147, -10], [105, -10], [105, 30], [20, 30], [20, -60]]], // Indischer Ozean
  14: [[[-180, 66], [180, 66], [180, 90], [-180, 90], [-180, 66]]], // Nordpolarmeer
  15: [[[-180, -90], [180, -90], [180, -60], [-180, -60], [-180, -90]]], // Südpolarmeer
};
const wasser = Object.entries(meer).map(([nr, ringe]) => ({ nr: Number(nr), d: pfad(ringe.map((r) => [r.concat([r[0]])]), 1) }));
// Mittelmeer: gehört zu keinem Ozean-Ziel, damit ein Tipp dort nicht als Atlantik zählt
const mittelmeer = pfad([[[[-6, 30], [37, 30], [37, 46], [-6, 46], [-6, 30]]]], 1);

const sphaere = pfad([[[...Array.from({ length: 181 }, (_, i) => [-180, 90 - i]), ...Array.from({ length: 181 }, (_, i) => [180, -90 + i]), [-180, 90]]]], 1);
const aequator = (() => { const a = proj([-180, 0]), b = proj([180, 0]); return `M${r1(a[0])} ${r1(a[1])}H${r1(b[0])}`; })();
const punkt = (lon, lat) => proj([lon, lat]).map(r1);

const daten = {
  breite: B, hoehe: H, sphaere, aequator, mittelmeer, land, wasser,
  // Ankerpunkte für Beschriftungen (Länge, Breite -> Karte)
  orte: {
    1: punkt(90, 50), 2: punkt(20, 5), 3: punkt(-100, 45), 4: punkt(-60, -15), 5: punkt(0, -80), 6: punkt(18, 52), 7: punkt(134, -25),
    11: punkt(-140, 5), "11b": punkt(165, 15), 12: punkt(-35, 25), 13: punkt(78, -20), 14: punkt(0, 78), 15: punkt(60, -64),
    nordpol: punkt(0, 90), suedpol: punkt(0, -90), deutschland: punkt(10, 51),
  },
};
const js = `// Erzeugt von tools/baue-weltkarte.mjs, nicht von Hand ändern.\n// Kartendaten: Natural Earth (gemeinfrei). Kontinente 1 bis 7, Meere 11 bis 15.\n(function (root) { root.LN_WELT = ${JSON.stringify(daten)}; })(typeof window !== "undefined" ? window : globalThis);\n`;
fs.writeFileSync(new URL("../public/weltkarte.js", import.meta.url), js);
console.log("public/weltkarte.js:", Math.round(js.length / 1024), "KB");
