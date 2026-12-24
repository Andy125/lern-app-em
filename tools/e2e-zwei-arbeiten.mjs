// Zwei Klassenarbeiten in einer Woche (Erdkunde 12.1., Bio 14.1.): beide Camps, neue Aufgabenarten, Erklär-Aufgaben mit
// Musterantwort, Prüfungs-Checks aller Stationen, Probe-Klassenarbeit und die Tagesmission bis zur zweiten Arbeit.
// Aufruf: node tools/e2e-zwei-arbeiten.mjs [ordner-fuer-bilder]
import fs from "node:fs";
import { oeffne, einrichten, aufgabe, ansicht, stand, loese, spieleEtappe, etappeLos, levelUpZu, korrigiere, ohneIosKlick, HANDY } from "./helfer.mjs";
import { pruefer } from "./lade.mjs";
const { ok, ende } = pruefer("Zwei Arbeiten");
const ordner = process.argv[2]; if (ordner) fs.mkdirSync(ordner, { recursive: true });
const H = "2026-12-24";
const { page, fehler, zu } = await oeffne({ test: { heute: H } });
const foto = async (n) => { if (ordner) { await page.waitForTimeout(300); await page.screenshot({ path: `${ordner}/${n}.png`, fullPage: true }); } };
const heim = () => page.evaluate(() => { const b = document.createElement("button"); b.dataset.act = "heim"; document.querySelector("#app").appendChild(b); b.click(); });
const status = () => page.evaluate(() => window.__LN.ui().runde.status);
const tagSetzen = async (d) => { await page.evaluate((d) => { window.__LN_TEST.heute = d; }, d); await heim(); };
const setze = (teil, modus, seed) => page.evaluate(([teil, modus, seed]) => { const R = window.__LN.ui().runde; R.specs.splice(R.i + 1, 0, { teil, modus, seed }); }, [teil, modus, seed]);
const passt = async (n) => { await page.setViewportSize(HANDY); ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${n}: passt aufs Handy`); await page.setViewportSize({ width: 820, height: 1180 }); };

await einrichten(page, "Testkind", "hund", "Flocke");
// Alter Stand: frühere Bio-Arbeit von Hand eingetragen, Fortschritt in alten Karten
await page.evaluate(() => { const s = window.__LN.stand(); s.plan.bio = { start: "2026-11-12", arbeit: "2026-11-26", titel: "Alte Arbeit" }; s.fortschritt.bio = { "sk-bild#1": { box: 4, sterne: 2, n: 6, ok: 5, reihe: 3, last: "2026-12-20" } }; s.fortschritt.erdkunde = { "la-aequator": { box: 3, sterne: 2, n: 4, ok: 4, reihe: 4, last: "2026-12-20" } }; window.__LN.speichern(); });
await page.reload(); await page.waitForSelector(".mission");
ok((await page.locator(".camp-held").count()) === 2, "Startseite: zwei Klausur-Camps");
const c0 = await page.locator(".camp-held").nth(0).textContent(), c1 = await page.locator(".camp-held").nth(1).textContent();
ok(c0.includes("Erdkunde") && c0.includes("19 Tage") && c1.includes("Bio") && c1.includes("21 Tage"), "nächste Arbeit zuerst, richtige Tage, die alte Bio-Arbeit ist abgelöst");
let s = await stand(page);
ok(s.plan.bio.arbeit === null && s.plan.bio.start === H && s.fortschritt.bio["sk-bild#1"].box === 4 && s.fortschritt.erdkunde["la-aequator"].sterne === 2, "Plan startet neu, Fortschritt bleibt");
const mt = await page.textContent(".mission");
ok(mt.includes("Erdkunde «Planeten und Sonnensystem»") && mt.includes("Bio «Lebewesen und Säugetiere»"), "Mission nennt beide Fächer: " + mt.trim().slice(0, 160));
await foto("40-start"); await passt("Startseite");

// ---------- Neue Aufgabenarten einzeln ----------
const proben = [["erdkunde", "gradnetz", [["gr-punkt", "grad-wahl"], ["gr-punkt", "grad-bauen"], ["gr-finden", "grad-finden"], ["gr-erkl", "erklaere"]]], ["erdkunde", "orientieren", [["hr-pfeil", "richtung-wahl"], ["hr-lage", "lagekarte-wahl"], ["hr-lage", "lagekarte-ort"], ["hr-lab", "labyrinth"], ["hr-skizze", "skizze"], ["hr-zeichen#4", "bild-wahl"]]], ["erdkunde", "massstab", [["ms-rechnen", "massstab-strecke"]]], ["bio", "rind", [["ri-bild#1", "bild-tippen"], ["ri-verd-erkl", "erklaere"]]]];
for (const [f, th, liste] of proben) {
  await page.click(`[data-act=fach][data-arg=${f}]`); await page.click("[data-act=themen]"); await page.click(`[data-act=thema][data-arg=${th}]`); await etappeLos(page);
  await page.evaluate(() => { const R = window.__LN.ui().runde; R.specs.splice(R.i + 1); });
  for (const [k, m] of liste) {
    if ((await status()) === "offen") { await loese(page); }
    await setze(k, m, 3); await page.click("[data-act=weiter]");
    const t = await aufgabe(page);
    ok(t && t.modus === m, `${k}: ${m} erscheint`);
    ok(!/undefined|NaN|\{hund/.test(await page.textContent("main")), `${m}: kein Platzhalter`);
    ok((await ohneIosKlick(page)).length === 0, `${m}: auf älteren iPads antippbar`);
    await passt(m); await foto("41-" + m + "-" + th);
    if (m === "erklaere") {
      await page.click("[data-act=selbst-zeigen]");
      ok((await page.locator(".muster").count()) === 1 && (await page.locator(".pruefliste .haken").count()) === t.liste.length, "Erklär-Aufgabe: Musterantwort und Punkte zum Abhaken");
      ok((await page.textContent("[data-act=selbst]")).includes(`0 von ${t.liste.length}`), "noch nichts abgehakt");
      await foto("42-erklaere-" + th);
      for (const b of (await page.locator("[data-act=haken]").all()).slice(0, 2)) await b.click();
      const wert = await page.getAttribute("[data-act=selbst]", "data-arg");
      ok(wert === (2 * 2 >= t.liste.length ? "fast" : "nein"), "Hälfte abgehakt: zählt als fast");
      await page.click("[data-act=selbst]");
      ok(["richtig", "loesung"].includes(await status()), "danach geht es weiter");
    } else { await loese(page); ok((await status()) === "richtig", `${m}: richtige Lösung wird angenommen`); }
  }
  await heim();
}

// ---------- Camps: alle Stationen, Prüfungs-Checks, Truhe, Klassenarbeit ----------
for (const f of ["erdkunde", "bio"]) {
  await heim();
  await page.click(`[data-act=camp][data-arg=${f}]`);
  ok((await stand(page)).camp[f].start === H && (await stand(page)).fach === f, `${f}: Camp gestartet`);
  const ids = await page.evaluate((f) => window.LN.planThemen(window.LN_FAECHER.find((x) => x.id === f)).map((t) => t.id), f);
  ok((await page.locator(".pfad .station").count()) === ids.length + 2, `${f}: ${ids.length} Stationen, Truhe und Klassenarbeit`);
  await foto("43-camp-" + f); await passt("Camp " + f);
  for (const id of ids) {
    await page.click(`[data-act=station][data-arg=${id}]`);
    ok((await page.textContent("main")).includes("Das musst du können"), `${f}/${id}: Station offen`);
    if (id === ids[0]) await foto("44-station-" + f);
    await page.click("[data-act=erkl]");
    for (let i = 0; i < 12 && (await page.locator("[data-act=erkl-weiter]").count()); i++) { ok(!/undefined|\{hund/.test(await page.textContent("main")), `${id}: Folie ohne Platzhalter`); await page.click("[data-act=erkl-weiter]"); }
    await page.click("[data-act=erkl-fertig]");
    await page.click("[data-act=check-los]");
    for (let i = 0; i < 20 && (await ansicht(page)) === "probe"; i++) await loese(page, { probe: true });
    if (id === ids[1] && (await ansicht(page)) === "probe-korrektur") await foto("45-korrektur-" + f);
    await korrigiere(page);
    await levelUpZu(page);
    ok((await stand(page)).camp[f].medaillen[id] === 100, `${f}/${id}: Prüfungs-Check lösbar, Gold`);
    await page.click("[data-act=camp]");
  }
  await page.click(".station.truhe"); await levelUpZu(page);
  ok((await stand(page)).camp[f].truhe === H && (await page.textContent(".truhe-offen")).includes(`Alle ${ids.length} Stationen`), `${f}: Schatztruhe offen`);
  await page.click(".boss-station");
  ok((await page.textContent("main")).includes("Füller"), `${f}: Material für die Klassenarbeit`);
  await page.click("[data-act=probe-los]");
  let n = 0; for (; n < 60 && (await ansicht(page)) === "probe"; n++) await loese(page, { probe: true });
  // eine Erklär-Aufgabe nur halb: Teilpunkte
  if ((await ansicht(page)) === "probe-korrektur") { const hk = await page.locator("[data-act=kor-haken]").all(); await hk[0].click(); await hk[1].click(); await page.click("[data-act=kor]"); }
  await korrigiere(page); await levelUpZu(page);
  const p = (await stand(page)).proben[f].slice(-1)[0];
  ok((await ansicht(page)) === "probe-ende" && p.punkte < p.max && p.punkte > p.max * 0.9 && p.max >= 30, `${f}: Klassenarbeit mit ${n} Aufgaben, ${p.punkte} von ${p.max} Punkten`);
  await foto("46-klassenarbeit-" + f);
}

// ---------- Mission: erster Tag ganz, dann jeden Tag bis zur Bio-Arbeit ----------
await heim(); await page.click("[data-act=mission]");
const faecher = await page.evaluate(() => window.__LN.ui().runde.etappen.map((e) => e.fach));
ok(faecher[1] === "erdkunde" && faecher[2] === "bio", `Mission: ${faecher.join(", ")}`);
for (let e = 0; e < 3; e++) { await spieleEtappe(page); if (e < 2) { await page.click("[data-act=bewegung]"); await page.waitForSelector("#pause-weiter:not([disabled])"); await page.click("#pause-weiter"); } }
ok((await ansicht(page)) === "mission-ende" && (await stand(page)).tage[H].mission, "Mission mit beiden Fächern geschafft");
for (let i = 1; i <= 22; i++) {
  const d = await page.evaluate(([h, i]) => window.LN.plusTage(h, i), [H, i]);
  await tagSetzen(d);
  const text = await page.textContent("main"), camps = await page.locator(".camp-held").count();
  ok(!/undefined|NaN/.test(text) && camps === (d <= "2027-01-12" ? 2 : d <= "2027-01-14" ? 1 : 0), `${d}: Startseite mit ${camps} Camps`);
  await page.click("[data-act=mission]");
  const et = await page.evaluate(() => window.__LN.ui().runde.etappen.map((e) => e.fach + ":" + e.art));
  if (d === "2027-01-11") ok(et.length === 3 && et.every((x) => x === "erdkunde:neu"), `${d}: nur Erdkunde`);
  if (d === "2027-01-12") { ok(et[0] === "erdkunde:leicht" && et.length === 4 && et.slice(1).every((x) => x.startsWith("bio")), `${d}: Mutmacher, dann Bio (${et.join(", ")})`); await heim(); ok((await page.textContent(".mission")).includes("Mutmacher"), "Text am Tag der ersten Arbeit"); await foto("47-tag-der-arbeit"); await page.click("[data-act=mission]"); }
  if (d === "2027-01-14") ok(et.length === 1 && et[0] === "bio:leicht", `${d}: Bio-Mutmacher`);
  await etappeLos(page); ok((await ansicht(page)) === "runde", `${d}: Etappe startet`);
}
// ---------- Eltern ----------
await tagSetzen(H);
await page.evaluate(() => { window.__LN_TEST.elternMs = 50; });
ok(fehler.length === 0, "keine Fehler im Browser: " + fehler.join(" | "));
await zu();
ende();
