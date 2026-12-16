// Klausur-Camp im Browser: Start mit altem Spielstand, Stationen (Erklärung, Training, Prüfungs-Check), Zeichnen im Gitter,
// Zeichenaufgaben auf Papier mit Selbst-Check, Probe-Klassenarbeit mit Pause, Punkten und Korrektur, Schatztruhe, Eltern-Ampel.
// Aufruf: node tools/e2e-camp.mjs [ordner-für-screenshots]
import fs from "node:fs";
import { oeffne, einrichten, aufgabe, ansicht, stand, loese, falsch, spieleEtappe, langDruecken, levelUpZu, tippeGitter, korrigiere, pruefer, ohneIosKlick, HANDY } from "./helfer.mjs";

const bilder = process.argv[2];
if (bilder) fs.mkdirSync(bilder, { recursive: true });
const { ok, ende } = pruefer("Klausur-Camp");
const H = "2026-12-16"; // zwei Tage vor der Arbeit
const { page, fehler, zu } = await oeffne({ test: { heute: H }, viewport: HANDY });
const foto = async (n) => { if (bilder) { await page.waitForTimeout(2700); await page.screenshot({ path: `${bilder}/${n}.png`, fullPage: true }); } };
const status = () => page.evaluate(() => window.__LN.ui().runde.status);
const setze = (teil, modus, seed) => page.evaluate(([teil, modus, seed]) => { const R = window.__LN.ui().runde; R.specs.splice(R.i + 1, 0, { teil, modus, seed }); }, [teil, modus, seed]);

await einrichten(page, "Testkind", "hund", "Flocke");
// alter Stand: war zuletzt im Fach Dividieren
await page.evaluate(() => { const s = window.__LN.stand(); s.fach = "mathe"; s.muenzen = 20; s.fortschritt.mathe = { "m-d3": { box: 4, sterne: 2, n: 6, ok: 5, reihe: 3, last: "2026-12-01" } }; s.fehler.mathe = ["m-d4"]; window.__LN.speichern(); });
await page.reload();
let s = await stand(page);
ok(s.fach === "figuren" && (await page.locator(".fach-tab.aktiv").textContent()).includes("Mathe") && s.fortschritt.mathe["m-d3"].sterne === 2, "alter Stand: das neue Mathe ist gewählt, alte Sterne bleiben gespeichert");
ok((await page.locator(".camp-held").count()) === 1 && (await page.textContent(".camp-held")).includes("Noch 2 Tage"), "Startseite: Camp mit Countdown");
ok((await page.textContent(".mission")).includes("Parallel und senkrecht"), "Mission: drei Trainings im Camp");
await page.click(".camp-held [data-act=camp]");
s = await stand(page);
ok(s.muenzen === 50 && s.tokens === 2 && s.camp.figuren.start === H, "Startgeschenk: 30 Münzen und 2 Tokens");
ok((await page.locator(".pfad .station").count()) === 8 && (await page.locator(".station.jetzt").count()) === 1, "Pfad mit sechs Stationen, Truhe und Klassenarbeit");
ok((await ohneIosKlick(page)).length === 0, "Camp: alles antippbar, auch auf älteren iPads");
await foto("camp");

// ---------- Station 1 ----------
await page.click("[data-act=station][data-arg=geraden]");
ok((await page.textContent("main")).includes("Das musst du können"), "Station zeigt, was man können muss");
await page.click("[data-act=erkl]");
while (await page.locator("[data-act=erkl-weiter]").count()) await page.click("[data-act=erkl-weiter]");
await page.click("[data-act=erkl-check] >> text=eine Hilfsgerade senkrecht zu g");
ok((await stand(page)).muenzen === 60, "Erklärung mit Check: 10 Münzen (doppelt)");
await page.click("[data-act=erkl-fertig]");
ok((await ansicht(page)) === "station", "zurück zur Station");
await page.click("[data-act=camp-training]");
ok((await page.textContent("main")).includes("Klausur-Bonus"), "Hinweis auf doppelte Münzen");
await page.click("[data-act=etappe-los]");
// Zeichnen im Gitter: setzen, wegnehmen, falsch, richtig
await setze("f-spiegel-gerade", "spiegel-figur", 4); await loese(page); await page.click("[data-act=weiter]");
let t = await aufgabe(page), m = (await stand(page)).muenzen;
ok(await page.locator("[data-act=pruefen]").isDisabled(), "Prüfen geht erst, wenn alle Punkte gesetzt sind");
ok((await ohneIosKlick(page)).length === 0 && (await page.evaluate(() => { const b = document.querySelector(".gitter-fig svg").getBoundingClientRect(); return [[0.1, 0.1], [0.5, 0.5], [0.9, 0.9]].every(([x, y]) => { const e = document.elementFromPoint(b.left + x * b.width, Math.min(innerHeight - 1, b.top + y * b.height)); return e && e.tagName === "BUTTON"; }); })), "über dem ganzen Zeichenfeld liegt ein echter Knopf (älteres iPad)");
await tippeGitter(page, t, t.loesung[0]);
ok((await page.evaluate(() => window.__LN.ui().runde.antwort.filter(Boolean).length)) === 1, "Punkt gesetzt, genau auf dem Gitterpunkt");
await tippeGitter(page, t, t.loesung[0]);
ok((await page.evaluate(() => window.__LN.ui().runde.antwort.filter(Boolean).length)) === 0, "noch einmal antippen nimmt ihn weg");
await tippeGitter(page, t, t.loesung[0]);
const f1 = [0, 1, 2].map((i) => [i, 9]).filter((p) => !t.loesung.some((q) => q.join() === p.join()));
await tippeGitter(page, t, f1[0]); await tippeGitter(page, t, f1[1]);
await page.click("[data-act=pruefen]");
ok((await status()) === "tipp" && (await page.evaluate(() => window.__LN.ui().runde.antwort.filter(Boolean).length)) === 1, "falsch: Richtiges bleibt stehen, Falsches verschwindet");
await foto("gitter-tipp");
await loese(page);
ok((await status()) === "richtig" && (await stand(page)).muenzen === m + 2, "nach einem Fehler richtig: noch 2 Münzen");
await page.click("[data-act=weiter]");
// Papier: Selbst-Check
await setze("f-papier-weit", "papier", 3); await loese(page); await page.click("[data-act=weiter]");
ok((await page.locator(".papier").count()) === 1 && (await page.locator(".pruefliste").count()) === 0, "Zeichenaufgabe: erst zeichnen, Lösung noch verdeckt");
await page.click("[data-act=selbst-zeigen]");
ok((await page.locator(".pruefliste .haken").count()) === 4 && (await page.locator("[data-act=selbst][data-arg=ja]").isDisabled()), "«Alles passt» erst nach der ganzen Prüfliste");
await foto("papier-selbst");
m = (await stand(page)).muenzen; await page.click("[data-act=selbst][data-arg=fast]");
ok((await status()) === "richtig" && (await stand(page)).muenzen === m + 2 && (await stand(page)).fehler.figuren.includes("f-papier-weit"), "kleine Abweichung: ehrlich geprüft gibt Münzen, kommt wieder");
await page.click("[data-act=weiter]");
// Papier mit prüfbarer Antwort, und ohne Heft
await setze("f-papier-schnitt", "papier", 5); await loese(page); await page.click("[data-act=weiter]");
t = await aufgabe(page);
await page.fill("#eingabe", String(t.loesung[1])); await page.fill("#eingabe-y", String(t.loesung[0])); await page.click("[data-act=pruefen]");
ok((await page.textContent(".rueck.tipp")).includes("Reihenfolge"), "x und y vertauscht: passender Hinweis");
await page.fill("#eingabe", String(t.loesung[0])); await page.fill("#eingabe-y", String(t.loesung[1])); await page.keyboard.press("Enter");
ok((await status()) === "richtig" && (await page.locator(".geo-fig svg").count()) === 1, "richtig, mit Lösungsbild");
await page.click("[data-act=weiter]");
await setze("f-papier-linien", "papier", 5); await loese(page); await page.click("[data-act=weiter]");
await page.click("[data-act=papier-spaeter]");
t = await aufgabe(page); ok(t && t.karte.indexOf("papier") < 0 && t.thema === "geraden", "kein Heft da: andere Aufgabe aus demselben Thema");
while ((await ansicht(page)) === "runde") { const st = await status(); if (st === "richtig" || st === "loesung") await page.click("[data-act=weiter]"); else await loese(page); }
await levelUpZu(page);
ok((await ansicht(page)) === "runde-ende" && (await stand(page)).camp.figuren.training.geraden === H && (await page.locator("[data-act=check-los]").count()) === 1, "Training geschafft, der Prüfungs-Check wird angeboten");
// Prüfungs-Check zuerst schlecht, dann gut
await page.click("[data-act=check-los]");
ok((await ansicht(page)) === "probe" && (await page.textContent(".runde-titel")).includes("Prüfungs-Check") && (await page.locator(".tipp-knopf").count()) === 0, "Prüfungs-Check ohne Tipps");
for (let i = 0; i < 20 && (await ansicht(page)) === "probe"; i++) await page.click("[data-act=probe-skip]");
await levelUpZu(page);
ok((await ansicht(page)) === "probe-ende" && (await page.textContent("main")).includes("Guter erster Blick") && (await page.locator("[data-act=camp-training]").count()) === 1 && (await page.locator(".luecken li").count()) >= 3, "nichts gewusst: keine Medaille, aber freundlich; Lücken werden genannt, Training angeboten");
ok((await page.locator(".kor").count()) === 5, "Korrektur mit jeder Aufgabe");
await page.locator(".kor summary").first().click();
ok((await page.locator(".kor[open] .kor-innen").first().textContent()).includes("übersprungen"), "aufgeklappt: eigene Antwort und Lösung");
await foto("check-bronze");
const machePruefung = async () => { for (let i = 0; i < 60 && (await ansicht(page)) === "probe"; i++) await loese(page, { probe: true }); await korrigiere(page); await levelUpZu(page); };
await page.click("main [data-act=camp]");
await page.click("[data-act=station][data-arg=geraden]"); await page.click("[data-act=check-los]");
const tk = (await stand(page)).tokens; await machePruefung();
s = await stand(page);
ok(s.camp.figuren.medaillen.geraden === 100 && s.tokens === tk + 1 && (await page.textContent("main")).includes("Gold"), "alles richtig: Gold und ein Token");
await foto("check-gold");

// ---------- die anderen Stationen ----------
for (const th of ["koordinaten", "achsen", "punktsym", "vierecke", "kreise"]) {
  await page.click("main [data-act=camp]"); await page.click(`[data-act=station][data-arg=${th}]`); await page.click("[data-act=check-los]"); await machePruefung();
  ok((await stand(page)).camp.figuren.medaillen[th] === 100, `Station ${th}: alle Prüfungsaufgaben lösbar, Gold`);
}
await page.click("main [data-act=camp]");
m = (await stand(page)).muenzen;
await page.click(".camp-ziel [data-act=truhe]"); await levelUpZu(page);
s = await stand(page);
ok(s.muenzen === m + 100 && s.traegt.includes("doktorhut") && (await page.locator(".truhe-offen").count()) === 1, "Schatztruhe: 100 Münzen und der Doktorhut");
await foto("truhe");

// ---------- Probe-Klassenarbeit mit Pause ----------
await page.click(".camp-ziel [data-act=probe-start]");
ok((await page.textContent("main")).includes("Punkte") && (await page.textContent("main")).includes("Zirkel"), "Klassenarbeit: Punkte und Material");
await page.click("[data-act=probe-los]");
await loese(page, { probe: true }); await page.click("[data-act=probe-skip]"); await loese(page, { probe: true });
await page.click("[data-act=camp-zurueck]");
ok((await ansicht(page)) === "camp" && (await stand(page)).probeOffen.i === 3, "Pause: die angefangene Arbeit ist gespeichert");
await page.reload();
await page.click(".camp-held [data-act=camp]");
await page.click("[data-act=probe-weitermachen]");
ok((await page.evaluate(() => window.__LN.ui().runde.i)) === 3 && (await page.evaluate(() => window.__LN.ui().runde.ergebnisse.filter(Boolean).length)) === 2, "nach dem Neustart geht es bei Aufgabe 4 weiter");
await foto("klassenarbeit");
let n = 0, gezeichnet = 0;
for (; n < 40 && (await ansicht(page)) === "probe"; n++) { const a = await aufgabe(page); if (a.papier) gezeichnet++; if (a.thema === "kreise") await page.click("[data-act=probe-skip]"); else await loese(page, { probe: true }); }
ok(gezeichnet >= 6 && (await ansicht(page)) === "probe-korrektur", `mindestens sechs Zeichenaufgaben (${gezeichnet}), am Schluss die eigene Korrektur`);
await foto("korrektur");
await korrigiere(page, "fast"); await levelUpZu(page);
s = await stand(page); const p = s.proben.figuren[0];
ok(s.proben.figuren.length === 1 && p.max >= 30 && p.punkte < p.max && p.themen.kreise === 0 && p.themen.achsen === 100 && s.probeOffen === null, `Ergebnis gespeichert: ${p.punkte} von ${p.max} Punkten`);
ok((await page.textContent(".punkte-gross")).includes(`${p.punkte} von ${p.max}`) && (await page.textContent("main .btn.haupt")).includes("Kreise"), "schwächstes Thema wird als Nächstes empfohlen");
await foto("klassenarbeit-ende");
await page.click("main [data-act=camp]");
ok((await page.locator(".koennen li.rot, .koennen li.gelb").count()) >= 1 && (await page.locator(".koennen li.gruen").count()) >= 1, "Ampel zeigt, was sitzt und was noch fehlt");

// ---------- Mission: drei Trainings, Eltern-Übersicht ----------
await page.click("[data-act=heim]");
await page.evaluate(() => { const s = window.__LN.stand(); s.einst.etappe = 4; s.einst.pause = false; window.__LN.speichern(); });
m = (await stand(page)).muenzen;
await page.click("[data-act=mission]");
for (let i = 0; i < 3; i++) { await spieleEtappe(page); if (i < 2) await page.click("[data-act=naechste-etappe]"); }
s = await stand(page);
ok((await ansicht(page)) === "mission-ende" && s.tage[H].mission && s.camp.figuren.training.koordinaten === H && s.camp.figuren.training.achsen === H, "Mission im Camp geschafft, Trainings abgehakt");
ok(s.muenzen - m >= 3 * (4 * 4 + 10) + 20, `Mission lohnt sich: ${s.muenzen - m} Münzen`);
await page.click("[data-act=heim]");
await langDruecken(page, "#eltern-knopf", 450);
ok((await page.textContent("main")).includes("Klausur-Check") && (await page.textContent("main")).includes("Hier hakt es noch") && (await page.textContent("main")).includes("Kreise ins Koordinatensystem zeichnen"), "Eltern sehen, was noch fehlt");
await foto("eltern");
await page.click("[data-act=eltern-reiter][data-arg=plan]");
ok((await page.textContent("table.plan")).includes("Klausur-Camp"), "Plan nennt das Camp");
ok(!(await page.textContent("body")).includes("{hund") && fehler.length === 0, "keine Fehler in der Konsole: " + fehler.join(" | "));
await zu();
ende();
