// iPad hochkant und quer, Handy: nichts ragt seitlich heraus, Tippflächen groß genug, Eingabeschrift mindestens 16 px
// (sonst zoomt Safari beim Tippen). Jede Aufgabenart wird einmal angezeigt.
// Aufruf: node tools/e2e-geraete.mjs [ordner-für-screenshots]
import fs from "node:fs";
import { oeffne, einrichten, ansicht, loese, pruefer, ohneIosKlick, IPAD_HOCH, IPAD_QUER, HANDY, langDruecken } from "./helfer.mjs";
import { starteServer, starteBrowser } from "./server.mjs";

const bilder = process.argv[2];
if (bilder) fs.mkdirSync(bilder, { recursive: true });
const { ok, ende } = pruefer("Geräte");
const server = await starteServer();
const browser = await starteBrowser();

async function messe(page, wo) {
  const r = await page.evaluate(() => {
    const breit = document.documentElement.scrollWidth - window.innerWidth;
    const klein = [...document.querySelectorAll("input:not([type=checkbox]):not([type=file]), select")].filter((e) => e.offsetParent && parseFloat(getComputedStyle(e).fontSize) < 16).map((e) => e.id || e.tagName);
    const ziele = [...document.querySelectorAll("#app button:not([disabled])")].filter((e) => e.offsetParent !== null || e.tagName === "g").map((e) => { const b = e.getBoundingClientRect(); return { t: (e.textContent || e.className.baseVal || "").trim().slice(0, 30), h: b.height, w: b.width, c: e.className.baseVal || e.className }; });
    const zuKlein = ziele.filter((z) => !/eltern-knopf|tipp-knopf|leise-btn/.test(z.c) && (z.h < 40 || z.w < 40));
    return { breit, klein, zuKlein };
  });
  const tot = await ohneIosKlick(page);
  ok(!tot.length, `${wo}: alles Antippbare reagiert auch auf älteren iPads (${tot.slice(0, 3).join(", ")})`);
  ok(r.breit <= 1, `${wo}: nichts ragt seitlich heraus (${r.breit} px)`);
  ok(!r.klein.length, `${wo}: Eingabeschrift mind. 16 px (${r.klein.join(",")})`);
  ok(!r.zuKlein.length, `${wo}: Tippflächen mind. 40 px (${JSON.stringify(r.zuKlein.slice(0, 3))})`);
}

for (const [name, vp] of [["iPad hochkant", IPAD_HOCH], ["iPad quer", IPAD_QUER], ["Handy", HANDY]]) {
  const { page, fehler, zu } = await oeffne({ viewport: vp, server, browser });
  const foto = async (n) => { if (bilder) await page.screenshot({ path: `${bilder}/${name.replace(/ /g, "-")}-${n}.png`, fullPage: true }); };
  await messe(page, name + " Willkommen");
  await einrichten(page);
  await messe(page, name + " Start");
  await foto("start");
  // Jede Aufgabenart jedes Fachs einmal: im Fach frei üben und die Aufgaben direkt einfügen
  const arten = new Set();
  const faecher = await page.evaluate(() => window.LN_FAECHER.map((f) => f.id));
  for (const fid of faecher) {
    if (faecher.length > 1) await page.click(`[data-act=fach][data-arg=${fid}]`);
    await page.click("[data-act=themen]");
    await page.click('[data-act=thema][data-arg=""]');
    await page.click("[data-act=etappe-los]");
    const teile = await page.evaluate((fid) => { const f = window.LN_FAECHER.find((x) => x.id === fid); return window.LN.fachTeile(f).map((t) => ({ id: t.id, modi: [...new Set(window.LN.modi(t.karte))] })); }, fid);
    for (const t of teile) for (const m of t.modi) {
      if (arten.has(m)) continue;
      arten.add(m);
      await page.evaluate(([id, modus]) => { const R = window.__LN.ui().runde; R.specs.splice(R.i + 1, 0, { teil: id, modus, seed: 5 }); }, [t.id, m]);
      const st = await page.evaluate(() => window.__LN.ui().runde.status);
      if (st === "offen" || st === "tipp") await loese(page);
      await page.click("[data-act=weiter]");
      if ((await ansicht(page)) !== "runde") break;
      await messe(page, `${name} ${m}`);
      await foto("aufgabe-" + m);
      if (m === "bild-tippen") {
        // Daneben tippen (16 px schräg neben die richtige Stelle) zählt trotzdem für die nächste Stelle
        const a = await page.evaluate(() => window.__LN.aufgabe());
        const b = await page.locator(`[data-act=tippen][data-arg="${a.loesung}"] circle.ring`).boundingBox();
        await page.mouse.click(b.x + b.width / 2 + 11, b.y + b.height / 2 + 11);
        ok((await page.evaluate(() => window.__LN.ui().runde.status)) === "richtig", `${name}: knapp daneben getippt zählt für die nächste Stelle`);
      }
    }
    await page.click("[data-act=pause-runde]");
  }
  if (faecher.length > 1) await page.click(`[data-act=fach][data-arg=${faecher[0]}]`);
  const alleArten = await page.evaluate(() => { const m = new Set(); for (const f of window.LN_FAECHER) for (const t of window.LN.fachTeile(f)) for (const x of window.LN.modi(t.karte)) m.add(x); return m.size; });
  ok(arten.size === alleArten, `${name}: alle ${alleArten} Aufgabenarten angezeigt (${arten.size})`);
  await page.click(".hund-karte");
  await messe(page, name + " Tier");
  await foto("tier");
  await page.click("[data-act=heim]");
  // Spielhalle und alle Spiele: Spielfeld und Knöpfe passen ohne Scrollen auf den Bildschirm
  await page.evaluate(() => { const s = window.__LN.stand(); s.tokens = 5; window.__LN.speichern(); });
  await page.click(".arcade [data-act=spielhalle]");
  await messe(page, name + " Spielhalle");
  await foto("spielhalle");
  for (const art of ["tauchen", "run", "sprung", "kart"]) {
    if (art === "kart") { await page.click("[data-act=kart]"); await page.click("[data-act=kart-tor][data-arg='an:2']"); await messe(page, `${name} Kart-Level`); await foto("kart-level"); }
    await page.click(`[data-act=spiel-start][data-arg=${art}]`);
    await page.waitForTimeout(400);
    await messe(page, `${name} Spiel ${art}`);
    const r = await page.evaluate(() => {
      const c = document.querySelector("canvas.spielfeld").getBoundingClientRect();
      const st = document.querySelector(".steuerung"); const k = st ? st.getBoundingClientRect() : c;
      return { unten: Math.max(c.bottom, k.bottom), hoch: window.innerHeight, breit: c.width, hochFeld: c.height };
    });
    ok(r.unten <= r.hoch + 1, `${name} ${art}: Spielfeld und Knöpfe ohne Scrollen sichtbar (${Math.round(r.unten)} von ${r.hoch} px)`);
    ok(r.breit >= 200 && r.hochFeld >= 140, `${name} ${art}: Spielfeld groß genug (${Math.round(r.breit)} × ${Math.round(r.hochFeld)})`);
    await foto("spiel-" + art);
    if (art === "kart") {
      await page.evaluate(() => { const z = window.__LN.spiel().zustand(); z.t = 0; z.spieler.fs = z.torListe[0] - 16; });
      await page.waitForSelector(".kart-frage"); await foto("zahlentor");
      const passt = await page.evaluate(() => { const a = document.querySelector(".kart-frage").getBoundingClientRect(); return [...document.querySelectorAll("[data-kf]")].every((b) => { const r = b.getBoundingClientRect(); return r.top >= a.top - 1 && r.bottom <= a.bottom + 1 && r.height >= 44 && b.scrollWidth <= b.clientWidth + 1; }); });
      ok(passt, `${name}: alle Antworten am Zahlentor passen ins Bild und sind groß genug`);
    }
    await page.click("[data-act=spiel-abbrechen]");
    if (art === "kart") await page.click(".spiel-ende [data-act=kart]"), await page.click("main [data-act=spielhalle]"); else
    await page.click(".spiel-ende [data-act=spielhalle]");
  }
  {
    await page.click("[data-act=spiel-start][data-arg=finn]");
    await page.waitForSelector("iframe.finn-frame"); await page.waitForTimeout(900);
    const r = await page.evaluate(() => { const f = document.querySelector("iframe.finn-frame").getBoundingClientRect(); return { unten: f.bottom, hoch: window.innerHeight, breit: f.width, hochFeld: f.height }; });
    ok(r.unten <= r.hoch + 1 && r.breit >= 260 && r.hochFeld >= 200, `${name} finn: Spielrahmen passt auf den Bildschirm (${Math.round(r.breit)} × ${Math.round(r.hochFeld)})`);
    const innen = await page.frame({ url: /finn\/index\.html/ }).evaluate(() => { const c = document.querySelector("canvas#game").getBoundingClientRect(), k = document.querySelector(".controls").getBoundingClientRect(); return { unten: Math.max(c.bottom, k.bottom), hoch: window.innerHeight, breit: c.width }; });
    ok(innen.unten <= innen.hoch + 1 && innen.breit >= 240, `${name} finn: Spielfeld und Knöpfe im Rahmen sichtbar (${Math.round(innen.unten)} von ${innen.hoch} px)`);
    await foto("spiel-finn");
    await page.click("[data-act=spiel-abbrechen]");
    await page.click(".spiel-ende [data-act=spielhalle]");
  }
  await page.click("[data-act=heim]");
  await langDruecken(page, "#eltern-knopf", 450);
  for (const r of ["fortschritt", "plan", "einst", "sicherung"]) { await page.click(`[data-act=eltern-reiter][data-arg=${r}]`); await messe(page, `${name} Eltern ${r}`); }
  ok(fehler.length === 0, `${name}: keine Fehler in der Konsole ` + fehler.join(" | "));
  await zu();
}
await browser.close(); await server.stop();
ende();
