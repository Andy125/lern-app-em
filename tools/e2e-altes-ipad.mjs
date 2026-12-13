// Wie auf einem älteren iPad (iOS 12): Es gibt keine Pointer Events, nur Touch. Alles, was das Kind antippt,
// muss trotzdem funktionieren. Geprüft wird vor allem Finn im Rahmen, weil das Spiel eine eigene Steuerung hat.
// Aufruf: node tools/e2e-altes-ipad.mjs [ordner-fuer-bilder]
import { oeffne, einrichten, stand, ansicht } from "./helfer.mjs";
import { pruefer } from "./lade.mjs";
const { ok, ende } = pruefer("Älteres iPad");
const bilder = process.argv[2];

const { page, ctx, fehler, zu } = await oeffne();
// Pointer Events abschalten wie in Safari vor iOS 13: Es gibt kein PointerEvent, und solche Ereignisse kommen nie an
await ctx.addInitScript(() => {
  delete window.PointerEvent;
  const orig = EventTarget.prototype.addEventListener;
  EventTarget.prototype.addEventListener = function (t, f, o) { if (/^(pointer|gotpointercapture|lostpointercapture)/.test(t)) return; return orig.call(this, t, f, o); };
});
await page.reload();
ok(await page.evaluate(() => typeof window.PointerEvent === "undefined"), "Test läuft ohne Pointer Events");
await einrichten(page);
ok((await ansicht(page)) === "start", "App startet und lässt sich einrichten");

// Finger halten und loslassen über das Chrome-Protokoll (echte Touch-Ereignisse)
const cdp = await ctx.newCDPSession(page);
const finger = (x, y) => cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y, id: 1 }] });
const los = () => cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
const tippe = async (x, y) => { await finger(x, y); await page.waitForTimeout(60); await los(); };

// Finn im Rahmen: Startbildschirm antippen, dann mit dem Knopf nach rechts laufen
await page.evaluate(() => { const s = window.__LN.stand(); s.tokens = 2; window.__LN.speichern(); });
await page.click(".arcade [data-act=spielhalle]");
await page.click("[data-act=spiel-start][data-arg=finn]");
await page.waitForSelector("iframe.finn-frame");
const frame = await (await page.$("iframe.finn-frame")).contentFrame();
await frame.waitForFunction(() => window.__finn && window.__finn.st.state === "title");
ok((await frame.evaluate(() => typeof window.PointerEvent)) === "undefined", "auch im Spielrahmen keine Pointer Events");
const c = await (await frame.$("canvas#game")).boundingBox();
await tippe(c.x + c.width / 2, c.y + c.height / 2);
await page.waitForTimeout(300);
ok((await frame.evaluate(() => window.__finn.st.state)) === "play", "Finn: Tippen aufs Spielfeld startet das Level");
if (bilder) await page.screenshot({ path: `${bilder}/altes-ipad-finn.png` });
const rechts = await (await frame.$(".pad [data-k=r]")).boundingBox();
const x0 = await frame.evaluate(() => window.__finn.st.x);
await finger(rechts.x + rechts.width / 2, rechts.y + rechts.height / 2);
await page.waitForTimeout(700);
ok(await frame.evaluate(() => !!document.querySelector(".pad [data-k=r].on")), "Finn: gedrückter Knopf leuchtet");
await los();
await page.waitForTimeout(100);
const x1 = await frame.evaluate(() => window.__finn.st.x);
ok(x1 > x0 + 10, `Finn: Knopf gedrückt halten läuft nach rechts (${Math.round(x0)} -> ${Math.round(x1)})`);
ok(await frame.evaluate(() => !document.querySelector(".pad .on")), "Finn: nach dem Loslassen ist kein Knopf mehr gedrückt");
const sprung = await (await frame.$(".pad [data-k=j]")).boundingBox();
const y0 = await frame.evaluate(() => window.__finn.st.y);
await finger(sprung.x + sprung.width / 2, sprung.y + sprung.height / 2);
await page.waitForTimeout(220);
const y1 = await frame.evaluate(() => window.__finn.st.y);
await los();
ok(y1 < y0 - 4, `Finn: Sprung-Knopf springt (${Math.round(y0)} -> ${Math.round(y1)})`);
// Spiel beenden, zurück in die App
await page.click("[data-act=spiel-abbrechen]");
await page.waitForTimeout(300);
if (await page.locator(".spiel-ende [data-act=spielhalle]").count()) await page.click(".spiel-ende [data-act=spielhalle]");
ok((await ansicht(page)) === "spielhalle", "Finn lässt sich beenden, zurück in der Spielhalle");

// Tiefsee-Abenteuer: Finger halten steuert
await page.click("[data-act=spiel-start][data-arg=tauchen]");
await page.waitForTimeout(300);
const t = await page.locator("canvas.spielfeld").boundingBox();
const tx0 = await page.evaluate(() => window.__LN.spiel().zustand().x);
await finger(t.x + t.width * 0.9, t.y + t.height * 0.5); await page.waitForTimeout(600); await los();
ok((await page.evaluate(() => window.__LN.spiel().zustand().x)) > tx0 + 40, "Tauchen: Finger halten steuert");

ok(fehler.length === 0, "keine Fehler im Browser: " + fehler.join(" | "));
await zu();
ende();
