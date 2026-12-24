// Didaktik in der Oberfläche: Neues erst zeigen, dann fragen; Verwechslung erklären; «War geraten»; Tipp ist kein Fehler;
// Rückblick nach der Mission; Fragen für die Eltern. Aufruf: node tools/e2e-lernen.mjs [ordner-fuer-bilder]
import { oeffne, einrichten, aufgabe, ansicht, stand, loese, falsch, etappeLos, levelUpZu, ohneIosKlick, HANDY } from "./helfer.mjs";
import { pruefer } from "./lade.mjs";
const { ok, ende } = pruefer("Lernen");
const ordner = process.argv[2];
const { page, fehler, zu } = await oeffne();
const foto = async (n) => { if (ordner) await page.screenshot({ path: `${ordner}/${n}.png`, fullPage: true }); };
const runde = () => page.evaluate(() => { const R = window.__LN.ui().runde; return { status: R.status, neu: (R.neu || []).length, specs: R.specs, i: R.i, log: R.log, verwechslung: R.verwechslung }; });
const box = async (f, id) => ((await stand(page)).fortschritt[f] || {})[id];
await einrichten(page, "Testkind", "hund", "Flocke");

// ---------- Neu für dich: je Fach ohne eigene Erklärung ----------
for (const [fach, thema, sel] of [["englisch", "u1-checkin", ".vokabeln tbody tr"], ["merkliste", "ml-baum", ".merk-paar"], ["bio", "skelett", ".lernkarte"]]) {
  await page.click(`[data-act=fach][data-arg=${fach}]`);
  await page.click("[data-act=themen]"); await page.click(`[data-act=thema][data-arg=${thema}]`);
  await page.click("[data-act=etappe-los]");
  const da = await ansicht(page);
  ok(da === "neu" && (await page.locator(sel).count()) >= 1, `${fach}: neue Sachen werden zuerst gezeigt`);
  ok(!(await page.textContent("main")).match(/undefined|\{hund/), `${fach}: Vorschau ohne Platzhalter`);
  ok((await ohneIosKlick(page)).length === 0, `${fach}: Vorschau ist auf älteren iPads antippbar`);
  await page.setViewportSize(HANDY);
  ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${fach}: Vorschau passt aufs Handy`);
  await page.setViewportSize({ width: 820, height: 1180 });
  await foto("30-neu-" + fach);
  await page.click("[data-act=neu-los]");
  ok((await ansicht(page)) === "runde", `${fach}: danach kommen die Fragen`);
  await page.click("[data-act=pause-runde]");
}

// ---------- Verwechslung, Tipp, geraten ----------
await page.click("[data-act=fach][data-arg=englisch]");
await page.click("[data-act=themen]"); await page.click("[data-act=thema][data-arg=u1-checkin]");
await etappeLos(page);
let t = await aufgabe(page);
ok(t.art === "wahl", "neue Vokabel: erst zur Auswahl");
await falsch(page);
ok((await page.textContent(".rueck.tipp .verwechslung")).includes("heißt auf"), "nach der falschen Vokabel steht da, was sie bedeutet");
await foto("31-verwechslung");
await loese(page);
ok((await page.locator("[data-act=geraten]").count()) === 0, "nach einem Fehler keine Frage nach dem Raten");
await page.click("[data-act=weiter]");
t = await aufgabe(page); await loese(page);
ok((await box("englisch", t.teil)).box === 1, "auf Anhieb richtig: Box 1");
const muenzen = (await stand(page)).muenzen;
await page.click("[data-act=geraten]");
ok((await page.textContent(".rueck.gut")).includes("ehrlich") && (await page.locator("[data-act=geraten]").count()) === 0, "«War geraten» bringt eine freundliche Antwort");
ok((await stand(page)).muenzen === muenzen && (await box("englisch", t.teil)).box === 1 && (await box("englisch", t.teil)).reihe === 0, "geraten: Münzen bleiben, der Lernteil kommt bald wieder");
await foto("32-geraten");
await page.click("[data-act=weiter]");
t = await aufgabe(page);
await page.click("[data-act=tipp-zeigen]"); await loese(page);
ok(!((await stand(page)).fehler.englisch || []).includes(t.teil) && (await box("englisch", t.teil)).box === 0, "mit Tipp gelöst: kein Fehler, noch kein Fortschritt");
ok((await page.textContent(".rueck.gut")).includes("Tipp geholt"), "Tipp holen wird gelobt");
await page.click("[data-act=weiter]");
while ((await ansicht(page)) === "runde") { const st = (await runde()).status; if (st === "richtig" || st === "loesung") await page.click("[data-act=weiter]"); else await loese(page); }
await levelUpZu(page);
const text = await page.textContent(".rueckblick");
ok(text.includes("Das kannst du jetzt besser") && text.includes("Das kommt bald wieder"), "Rückblick zeigt Gelerntes und Wackliges");
await foto("33-rueckblick");
await page.click("[data-act=heim]");

// ---------- Mission: Festigen übt das Neue von eben, am Ende eine Frage zum Erklären ----------
await page.click("[data-act=mission]");
let neu = [], fest = [];
for (let e = 0; e < 3; e++) {
  await etappeLos(page);
  const ids = (await runde()).specs.map((x) => x.teil); if (e === 1) neu = ids; if (e === 2) fest = ids;
  while ((await ansicht(page)) === "runde") { const st = (await runde()).status; if (st === "richtig" || st === "loesung") await page.click("[data-act=weiter]"); else await loese(page); }
  await levelUpZu(page);
  if (e < 2) { await page.click("[data-act=bewegung]"); await page.waitForSelector("#pause-weiter:not([disabled])"); await page.click("#pause-weiter"); if (e === 1) { ok((await page.textContent("main")).includes("Das Neue von eben"), "Festigen sagt, wozu es gut ist"); await foto("34-festigen"); } }
}
ok(fest.length && fest.every((x) => neu.includes(x)), `Festigen übt genau das Neue (${fest.join(", ")})`);
ok((await page.textContent("main")).includes("Erklär es heute jemandem"), "nach der Mission: eine Frage zum Weitererklären");
await foto("35-mission-ende");
ok(fehler.length === 0, "keine Fehler im Browser: " + fehler.join(" | "));
await zu();
ende();
