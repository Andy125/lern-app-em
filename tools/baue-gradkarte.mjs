// Baut public/gradkarte.js: die Landflächen für Aufgaben zum Gradnetz, einmal als Globus (Blick auf 0° Länge) und
// einmal als flache Karte, bei der Breite und Länge gerade Linien sind.
// Aufruf: node tools/baue-gradkarte.mjs   (nur nötig, wenn sich die Karte ändern soll)
// Daten: Natural Earth 1:110 Mio. (gemeinfrei) über world-atlas.
import fs from "node:fs";
import { createRequire } from "node:module";
import { geoOrthographic, geoEquirectangular, geoPath } from "d3-geo";
import * as topo from "topojson-client";
const require = createRequire(import.meta.url);
const welt = require("world-atlas/land-110m.json");
const land = topo.feature(welt, welt.objects.land);
const rund = (d, n) => d.replace(/-?\d+\.\d+/g, (x) => String(Number(Number(x).toFixed(n))));

// Diese Zahlen stehen genauso in orientierung.js (dort rechnet die App die Punkte aus)
const G = { cx: 220, cy: 220, r: 205, kipp: 12 }, F = { x0: 320, y0: 200, k: 2.1 };
const globus = geoOrthographic().scale(G.r).translate([G.cx, G.cy]).rotate([0, -G.kipp]).clipAngle(90).precision(0.6);
const flach = geoEquirectangular().scale((F.k * 180) / Math.PI).translate([F.x0, F.y0]).clipExtent([[0, 0], [640, 400]]).precision(0.6);
const out = { globus: rund(geoPath(globus)(land), 0), flach: rund(geoPath(flach)(land), 0) };
fs.writeFileSync(new URL("../public/gradkarte.js", import.meta.url), `// Erzeugt von tools/baue-gradkarte.mjs, nicht von Hand ändern. Kartendaten: Natural Earth (gemeinfrei).\n(function (root) { root.LN_GRAD = ${JSON.stringify(out)}; })(typeof window !== "undefined" ? window : globalThis);\n`);
console.log("gradkarte.js", Object.values(out).map((x) => x.length));
