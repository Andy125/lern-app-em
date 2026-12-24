// Gemeinsame Helfer für die Browser-Tests: App öffnen, Aufgaben über die Oberfläche lösen.
import { starteServer, starteBrowser } from "./server.mjs";
import fs from "node:fs";
import path from "node:path";
import { PUBLIC } from "./lade.mjs";

export const VERSION = Number((fs.readFileSync(path.join(PUBLIC, "version.js"), "utf8").match(/n:\s*(\d+)/) || [])[1]);
export const IPAD_HOCH = { width: 820, height: 1180 };
export const IPAD_QUER = { width: 1180, height: 820 };
export const HANDY = { width: 390, height: 844 };

export async function oeffne({ test = {}, viewport = IPAD_HOCH, server, browser } = {}) {
  const srv = server || (await starteServer());
  const b = browser || (await starteBrowser());
  const ctx = await b.newContext({ viewport, hasTouch: true, acceptDownloads: true });
  const t = Object.assign({ seed: 11, pauseMs: 150, keinSW: true, heute: "2026-11-12", elternMs: 200, download: true }, test);
  await ctx.addInitScript((x) => { window.__LN_TEST = x; }, t);
  const page = await ctx.newPage();
  const fehler = [];
  page.on("pageerror", (e) => fehler.push("Seitenfehler: " + e.message));
  page.on("console", (m) => { if (m.type() === "error" && !/favicon/.test(m.text())) fehler.push("Konsole: " + m.text()); });
  await page.goto(srv.url);
  return { srv, b, ctx, page, fehler, zu: async () => { await ctx.close(); if (!browser) await b.close(); if (!server) await srv.stop(); } };
}

export async function einrichten(page, name = "Testkind", art = "fuchs", tiername = "Flocke") {
  await page.fill("#name", name); await page.click("[data-act=w-name]");
  await page.click(`[data-act=w-tier][data-arg=${art}]`); await page.click("[data-act=w-tier-ok]");
  await page.fill("#tiername", tiername); await page.click("[data-act=w-fertig]");
  await page.waitForSelector(".mission");
}

export const aufgabe = (page) => page.evaluate(() => window.__LN.aufgabe());
export const ansicht = (page) => page.evaluate(() => window.__LN.ui().ansicht);
export const stand = (page) => page.evaluate(() => JSON.parse(JSON.stringify(window.__LN.stand())));

// Aufgabe richtig lösen, so wie ein Kind tippen würde
// Antippen: Auf der Weltkarte ist ein Gebiet eine große Fläche (der Pazifik sogar zweigeteilt), deshalb dort
// das Klick-Ereignis direkt auf die Fläche geben statt auf die Mitte ihres Rahmens zu klicken
async function tippe(page, t, nr) {
  const sel = `[data-act=tippen][data-arg="${nr}"]`;
  if (t.fig && t.fig.welt) await page.locator(sel).first().dispatchEvent("click");
  else await page.click(sel);
}

// Safari auf älteren iPads löst nur dort einen Klick aus, wo ein echtes Bedienelement liegt oder «cursor: pointer» gilt.
// Chrome ist großzügiger, deshalb wird die Regel hier nachgestellt. Geprüft wird auch, was an der Stelle wirklich oben liegt.
export const ohneIosKlick = (page) => page.evaluate(() => {
  const echt = (e) => /^(BUTTON|A|INPUT|LABEL|SELECT|SUMMARY)$/.test(e.tagName) || getComputedStyle(e).cursor === "pointer";
  const raus = [];
  for (const e of document.querySelectorAll("#app [data-act]")) {
    if (e.disabled) continue;
    const b = e.getBoundingClientRect(); if (!b.width || !b.height) continue;
    if (!echt(e) || getComputedStyle(e).pointerEvents === "none") raus.push(e.tagName + " " + e.getAttribute("data-act"));
  }
  return raus;
});
// Auf einen Gitterpunkt tippen, mit echter Fingerberührung
export async function tippeGitter(page, t, p) {
  await page.locator("[data-act=gitter]").scrollIntoViewIfNeeded();
  const b = await page.locator("[data-act=gitter]").boundingBox();
  const [x, y] = await page.evaluate(([g, p]) => window.LN.FIG.gitterAnteil(g, p), [t.g, p]);
  await page.touchscreen.tap(b.x + x * b.width, b.y + y * b.height);
}
// Nach einer Prüfung: gezeichnete Aufgaben selbst korrigieren
export async function korrigiere(page, wert = "ja") {
  for (let k = 0; k < 20 && (await ansicht(page)) === "probe-korrektur"; k++) {
    if (wert === "ja") for (const b of await page.locator("[data-act=kor-haken]").all()) await b.click();
    await page.click(`[data-act=kor][data-arg=${wert}]`);
  }
}

export async function loese(page, { probe = false } = {}) {
  const t = await aufgabe(page);
  const pruef = probe ? "[data-act=probe-weiter]" : "[data-act=pruefen]";
  switch (t.art) {
    case "wahl": await page.click(`[data-act=waehle][data-arg="${t.optionen.indexOf(t.loesung)}"]`); if (probe) await page.click(pruef); break;
    case "wahr": await page.click(`[data-act=waehle][data-arg="${t.loesung ? 0 : 1}"]`); if (probe) await page.click(pruef); break;
    case "tippen": await tippe(page, t, t.loesung); if (probe) await page.click(pruef); break;
    case "mehr": for (const x of t.loesung) await page.click(`[data-act=mehr][data-arg="${t.optionen.indexOf(x)}"]`); await page.click(pruef); break;
    case "reihe":
      while (await page.locator("[data-act=reihe-raus]:not([disabled])").count()) await page.locator("[data-act=reihe-raus]:not([disabled])").first().click();
      for (const x of t.loesung) await page.click(`[data-act=reihe-rein][data-arg="${t.items.indexOf(x)}"]`);
      await page.click(pruef); break;
    case "paare":
      for (const l of t.links) { await page.click(`[data-act=paar-l][data-arg="${t.links.indexOf(l)}"]`); await page.click(`[data-act=paar-r][data-arg="${t.rechts.indexOf(t.loesung[l])}"]`); }
      await page.click(pruef); break;
    case "luecke":
      for (let i = 0; i < t.loesung.length; i++) {
        await page.click(`[data-act=luecke][data-arg="${i}"]`);
        const idx = await page.evaluate((w) => [...document.querySelectorAll("[data-act=wort]")].findIndex((b) => !b.disabled && b.textContent === w), t.loesung[i]);
        await page.click(`[data-act=wort][data-arg="${idx}"]`);
      }
      await page.click(pruef); break;
    case "schreiben": case "zahl": await page.fill("#eingabe", String(t.loesung)); await page.click(pruef); break;
    case "koord": await page.fill("#eingabe", String(t.loesung[0])); await page.fill("#eingabe-y", String(t.loesung[1])); await page.click(pruef); break;
    case "gitter": {
      // schon Richtiges bleibt stehen: nur die offenen Punkte tippen
      const da = await page.evaluate(() => window.__LN.ui().runde.antwort.map(Boolean));
      for (let i = 0; i < t.loesung.length; i++) if (!da[i]) await tippeGitter(page, t, t.loesung[i]);
      await page.click(pruef); break;
    }
    case "selbst":
      if (probe) { await page.click(pruef); break; }
      await page.click("[data-act=selbst-zeigen]");
      for (let i = 0; i < t.liste.length; i++) await page.click(`[data-act=haken][data-arg="${i}"]`);
      await page.click("[data-act=selbst][data-arg=ja]"); break;
    case "division": await loeseDivision(page); break;
    case "ergebnis": await page.fill("#eingabe", String(t.loesung.q)); await page.fill("#eingabe-rest", t.loesung.r ? String(t.loesung.r) : ""); await page.click(pruef); break;
    case "detektiv": await page.click(`[data-act=zeile][data-arg="${t.loesung}"]`); if (probe) await page.click(pruef); break;
    default: throw new Error("unbekannte Art " + t.art);
  }
  return t;
}

// Rechen-Werkstatt: Schritt für Schritt über den Ziffernblock, so wie ein Kind tippt
export async function divSchritt(page) {
  return page.evaluate(() => { const R = window.__LN.ui().runde; const m = R.task.ablauf[R.div.pos]; return { status: R.status, typ: m.typ, wert: m.wert, start: Number(R.task.div.ziffern.slice(0, R.task.div.anfang).join("")), anfaenge: R.task.anfaenge, pos: R.div.pos }; });
}
export async function tippeDivision(page, wert, typ, anfaenge) {
  if (typ === "start") await page.click(`[data-act=div-start][data-arg="${anfaenge.indexOf(Number(wert))}"]`);
  else if (typ === "runter") await page.click("[data-act=div-runter]");
  else { for (const d of String(wert)) await page.click(`[data-act=np][data-arg="${d}"]`); if (typ !== "ziffer") await page.click("[data-act=np-ok]"); }
}
export async function loeseDivision(page) {
  for (let i = 0; i < 80; i++) {
    const z = await divSchritt(page);
    if (z.status !== "offen" && z.status !== "tipp") return;
    await tippeDivision(page, z.typ === "start" ? z.start : z.wert, z.typ, z.anfaenge);
  }
  throw new Error("Division nicht fertig geworden");
}

// Aufgabe falsch beantworten (bei Auswahl: eine falsche Option)
export async function falsch(page) {
  const t = await aufgabe(page);
  switch (t.art) {
    case "wahl": { const i = await page.evaluate((l) => [...document.querySelectorAll("[data-act=waehle]")].findIndex((b) => !b.disabled && b.textContent !== l), t.loesung); await page.click(`[data-act=waehle][data-arg="${i}"]`); break; }
    case "wahr": await page.click(`[data-act=waehle][data-arg="${t.loesung ? 1 : 0}"]`); break;
    case "tippen": { const nr = await page.evaluate((l) => [...document.querySelectorAll("[data-act=tippen]")].filter((g) => !g.classList.contains("falsch")).map((g) => Number(g.dataset.arg)).find((n) => n !== l), t.loesung); await tippe(page, t, nr); break; }
    case "mehr": { const x = t.optionen.find((o) => !t.loesung.includes(o)); await page.click(`[data-act=mehr][data-arg="${t.optionen.indexOf(x)}"]`); await page.click("[data-act=pruefen]"); break; }
    case "reihe": for (const x of t.loesung.slice().reverse()) await page.click(`[data-act=reihe-rein][data-arg="${t.items.indexOf(x)}"]`); await page.click("[data-act=pruefen]"); break;
    case "paare": {
      const r = t.links.map((l) => t.loesung[l]); r.push(r.shift());
      for (let i = 0; i < t.links.length; i++) { await page.click(`[data-act=paar-l][data-arg="${i}"]`); await page.click(`[data-act=paar-r][data-arg="${t.rechts.indexOf(r[i])}"]`); }
      await page.click("[data-act=pruefen]"); break;
    }
    case "luecke": {
      for (let i = 0; i < t.loesung.length; i++) {
        await page.click(`[data-act=luecke][data-arg="${i}"]`);
        const idx = await page.evaluate((w) => [...document.querySelectorAll("[data-act=wort]")].findIndex((b) => !b.disabled && b.textContent !== w), t.loesung[i]);
        await page.click(`[data-act=wort][data-arg="${idx}"]`);
      }
      await page.click("[data-act=pruefen]"); break;
    }
    case "schreiben": await page.fill("#eingabe", "Quatschwort"); await page.click("[data-act=pruefen]"); break;
    case "zahl": await page.fill("#eingabe", String(t.loesung + 7)); await page.click("[data-act=pruefen]"); break;
    case "koord": await page.fill("#eingabe", String(t.loesung[0] + 1)); await page.fill("#eingabe-y", String(t.loesung[1])); await page.click("[data-act=pruefen]"); break;
    case "gitter": {
      const i = await page.evaluate(() => window.__LN.ui().runde.antwort.findIndex((x) => !x));
      const andere = []; for (let x = 0; x <= t.g.X; x++) for (let y = 0; y <= t.g.Y; y++) if (!t.schritte.some((s) => s.erlaubt.includes(x + "," + y))) andere.push([x, y]);
      for (let k = i; k < t.schritte.length; k++) if (!(await page.evaluate((k) => window.__LN.ui().runde.antwort[k], k))) await tippeGitter(page, t, andere[k]);
      await page.click("[data-act=pruefen]"); break;
    }
    case "selbst": await page.click("[data-act=selbst-zeigen]"); await page.click("[data-act=selbst][data-arg=nein]"); break;
    case "ergebnis": await page.fill("#eingabe", String(t.loesung.q + 7)); await page.click("[data-act=pruefen]"); break;
    case "detektiv": { const z = await page.evaluate(() => [...document.querySelectorAll("[data-act=zeile]:not([disabled])")].map((b) => b.dataset.arg)); await page.click(`[data-act=zeile][data-arg="${z.find((x) => x !== t.loesung)}"]`); break; }
    case "division": {
      // falsch an der aktuellen Stelle
      const z = await divSchritt(page);
      if (z.typ === "start") await tippeDivision(page, z.anfaenge.find((a) => a !== z.start), "start", z.anfaenge);
      else if (z.typ === "ziffer") await tippeDivision(page, (z.wert + 1) % 10, "ziffer");
      else if (z.typ !== "runter") await tippeDivision(page, z.wert + 1, z.typ);
      break;
    }
  }
  return t;
}

// Etappe starten; neue Vokabeln, Begriffe und Bilder zeigt die App vorher unter «Neu für dich»
export async function etappeLos(page) {
  await page.click("[data-act=etappe-los]");
  if ((await ansicht(page)) === "neu") await page.click("[data-act=neu-los]");
}

// Eine ganze Etappe richtig spielen (ab Etappen-Start), liefert die Anzahl Aufgaben
export async function spieleEtappe(page, { fehlerBei = [] } = {}) {
  await etappeLos(page);
  let n = 0;
  while ((await ansicht(page)) === "runde") {
    const status = await page.evaluate(() => window.__LN.ui().runde.status);
    if (status === "richtig" || status === "loesung") { await page.click("[data-act=weiter]"); continue; }
    if (fehlerBei.includes(n) && status === "offen") { await falsch(page); n++; continue; }
    await loese(page); n++;
  }
  await levelUpZu(page);
  return n;
}

// Level-Up-Fenster schließen, falls es offen ist
export async function levelUpZu(page) {
  if (await page.locator("[data-act=levelup-zu]").count()) await page.click("[data-act=levelup-zu]");
}

export async function langDruecken(page, sel, ms) {
  await page.locator(sel).scrollIntoViewIfNeeded();
  const box = await page.locator(sel).boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down(); await page.waitForTimeout(ms); await page.mouse.up();
}

export function pruefer(name) {
  let n = 0; const fehler = [];
  const ok = (bed, text) => { n++; if (!bed) { fehler.push(text); console.log("FAIL " + text); } };
  const ende = () => { if (fehler.length) { console.log(`${name}: ${fehler.length} von ${n} Prüfungen fehlgeschlagen`); process.exit(1); } console.log(`${name}: alle ${n} Prüfungen bestanden`); };
  return { ok, ende };
}
