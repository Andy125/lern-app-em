// Tests der Logik: Inhalte gültig, jede Aufgabe unabhängig nachgerechnet, Rechtschreibung, Speicher, Plan.
// Aufruf: node tools/test-logic.mjs
import { ladeLogik, pruefer } from "./lade.mjs";

const { L, FAECHER, ctx } = ladeLogik({ archiv: true });
const ctxWelt = () => ctx.LN_WELT;
const { ok, ende } = pruefer("Logik");
const SEEDS = 40;

ok(FAECHER.length >= 1, "mindestens ein Fach geladen");

// ---------- Inhalte gültig ----------
for (const fach of FAECHER) {
  const F = fach.id;
  ok(typeof fach.name === "string" && fach.name && fach.icon, `${F}: Name und Icon`);
  ok(Array.isArray(fach.themen) && fach.themen.length >= 1, `${F}: hat Themen`);
  const ids = new Set();
  for (const th of fach.themen) {
    ok(th.id && th.name && Array.isArray(th.karten) && th.karten.length, `${F}/${th.id}: Thema mit Karten`);
    if (th.warum) ok(th.warum.frage && th.warum.text, `${F}/${th.id}: Warum-Einstieg mit Frage und Text`);
    if (th.fakten) ok(Array.isArray(th.fakten) && th.fakten.every((x) => typeof x === "string" && x.length > 10), `${F}/${th.id}: Fakten sind Sätze`);
    for (const k of th.karten) {
      const K = `${F}/${k.id}`;
      ok(!ids.has(k.id), `${K}: Karten-ID eindeutig`); ids.add(k.id);
      ok(L.TYPEN.includes(k.typ) || k.typ === "auftrag", `${K}: Typ bekannt (${k.typ})`);
      if (k.typ === "auftrag") ok(k.titel && k.text && ["basteln", "forschen", "bewegen"].includes(k.art), `${K}: Auftrag mit Titel, Text und Art`);
      // Platzhalter für den Hundenamen nur in Texten, nie in Lösungen, Optionen oder Lücken
      const loesungsFelder = JSON.stringify([k.begriff, k.antwort, k.falsch, k.paare, k.gruppen, k.schritte, k.text && k.typ === "luecke" ? k.text : "", k.marken, k.auch, k.en, k.de, k.auchEn, k.typ === "vokabel" ? k.satz : ""]);
      ok(!/\{hund/.test(loesungsFelder), `${K}: {hund} nicht in Lösungen oder Lücken`);
      ok(!/\{(?!hund3?\})[^}]*\}/.test(JSON.stringify([k.warum, k.merk, k.tipp, k.erklaerung, k.bedeutung, k.frage, k.typ === "vokabel" ? "" : k.satz, k.korrektur, k.titel, k.typ === "auftrag" ? k.text : ""])), `${K}: nur bekannte Platzhalter`);
      if (k.typ === "begriff") ok(k.begriff && k.bedeutung, `${K}: Begriff und Bedeutung`);
      if (k.typ === "welt") {
        const W = ctxWelt();
        ok(Array.isArray(k.gebiete) && k.gebiete.length >= 3, `${K}: mind. 3 Gebiete`);
        ok(new Set(k.gebiete.map((m) => m.nr)).size === k.gebiete.length && new Set(k.gebiete.map((m) => L.norm(m.begriff))).size === k.gebiete.length, `${K}: Nummern und Namen eindeutig`);
        const gebiete = k.karte === "europa" ? (ctx.LN_EUROPA ? ctx.LN_EUROPA.laender : []) : W ? W.land.concat(W.wasser) : [];
        for (const m of k.gebiete) ok(gebiete.some((g) => g.nr === m.nr && (g.d.length > 20 || g.klein)), `${K}: Gebiet ${m.nr} (${m.begriff}) ist auf der Karte`);
        if (k.karte === "europa") for (const m of k.gebiete) { const g = gebiete.find((x) => x.nr === m.nr); ok(g && L.norm(g.name) === L.norm(m.begriff), `${K}: Kartenname passt zu ${m.begriff}`); }
      }
      if (k.typ === "frage" && k.karte) {
        const g = ctx.LN_EUROPA && ctx.LN_EUROPA.laender.find((x) => x.nr === k.karte.markiert);
        ok(g && k.frage.includes(g.name) && L.norm(g.stadt) === L.norm(k.antwort), `${K}: Karte zeigt das gefragte Land und seine Hauptstadt`);
      }
      if (k.typ === "frage") {
        ok(k.frage && k.antwort && Array.isArray(k.falsch) && k.falsch.length >= 2, `${K}: Frage, Antwort, mind. 2 falsche`);
        ok(!k.falsch.some((x) => L.norm(x) === L.norm(k.antwort)), `${K}: richtige Antwort nicht unter den falschen`);
      }
      if (k.typ === "zahl") ok(k.frage && typeof k.antwort === "number", `${K}: Zahl-Frage`);
      if (k.typ === "wahr") ok(k.satz && typeof k.wahr === "boolean" && (k.wahr || k.korrektur), `${K}: Satz, wahr/falsch, Korrektur bei falsch`);
      if (k.typ === "paare") {
        ok(k.paare.length >= 3, `${K}: mind. 3 Paare`);
        ok(new Set(k.paare.map((p) => L.norm(p[0]))).size === k.paare.length, `${K}: linke Seiten eindeutig`);
        ok(new Set(k.paare.map((p) => p[1])).size >= 3, `${K}: mind. 3 verschiedene rechte Seiten`);
      }
      if (k.typ === "gruppen") {
        const alle = Object.values(k.gruppen).flat();
        ok(Object.keys(k.gruppen).length >= 2, `${K}: mind. 2 Gruppen`);
        ok(new Set(alle.map(L.norm)).size === alle.length, `${K}: kein Eintrag in zwei Gruppen`);
      }
      if (k.typ === "reihe") ok(k.schritte.length >= 3 && new Set(k.schritte).size === k.schritte.length, `${K}: mind. 3 verschiedene Schritte`);
      if (k.typ === "luecke") {
        const luecken = [...String(k.text).matchAll(/\{([^}]+)\}/g)].map((m) => m[1]);
        ok(luecken.length >= 1, `${K}: mind. eine Lücke`);
        ok(!(k.extra || []).some((x) => luecken.includes(x)), `${K}: Extra-Wörter sind keine Lösungen`);
      }
      if (k.typ === "vokabel") {
        ok(k.en && k.de, `${K}: Vokabel mit en und de`);
        if (k.satz) ok((String(k.satz).match(/\{[^}]+\}/g) || []).length === 1, `${K}: Satz mit genau einer Lücke`);
      }
      // Mathe: erzeugte Aufgaben brauchen einen Titel und gültige Bereiche
      if (["teilen", "detektiv", "ueberschlag", "umkehr", "kopf", "sach", "passt"].includes(k.typ)) ok(typeof k.titel === "string" && k.titel.length > 3, `${K}: Titel für die Übersicht`);
      if (k.typ === "teilen" || k.typ === "detektiv" || k.typ === "ueberschlag") {
        const [s1, s2] = [].concat(k.stellen), [d1, d2] = [].concat(k.divisor);
        ok(s1 >= 3 && (s2 || s1) <= 6 && d1 >= 2 && (d2 || d1) <= 99, `${K}: Stellen und Divisor im Rahmen (Divisor höchstens zweistellig)`);
      }
      if (k.typ === "sach") {
        ok(k.text && /\{a\}/.test(k.text) && /\{b\}/.test(k.text) && k.frage && ["q", "r", "auf"].includes(k.antwort), `${K}: Sachaufgabe mit {a}, {b}, Frage und Antwortart`);
        if (k.antwort !== "q") ok(k.rest === true, `${K}: «${k.antwort}» braucht einen Rest`);
      }
      if (k.typ === "bild") {
        ok(k.svg && k.viewBox && k.marken.length >= 3, `${K}: Bild mit mind. 3 Marken`);
        ok(new Set(k.marken.map((m) => m.nr)).size === k.marken.length, `${K}: Nummern eindeutig`);
        ok(new Set(k.marken.map((m) => L.norm(m.begriff))).size === k.marken.length, `${K}: Begriffe eindeutig`);
        const [, , w, h] = k.viewBox.split(/\s+/).map(Number);
        ok(k.marken.every((m) => m.x >= 0 && m.y >= 0 && m.x <= w && m.y <= h), `${K}: Marken im Bild`);
        // Marken nicht übereinander: Tippfläche hat Radius 20 in Bildeinheiten, also mind. 40 Abstand
        for (const a of k.marken) for (const b of k.marken) if (a.nr < b.nr) ok(Math.hypot(a.x - b.x, a.y - b.y) >= 40, `${K}: Marken ${a.nr} und ${b.nr} liegen zu nah`);
      }
    }
  }
  const vok = fach.themen.flatMap((t) => t.karten).filter((k) => k.typ === "vokabel");
  ok(new Set(vok.map((k) => k.en.toLowerCase())).size === vok.length, `${F}: englische Wörter eindeutig`);
  ok(new Set(vok.map((k) => L.norm(k.de))).size === vok.length, `${F}: deutsche Bedeutungen eindeutig`);
  ok(vok.length === 0 || vok.length >= 4, `${F}: 0 oder mind. 4 Vokabeln (für Auswahl)`);
  const begriffKarten = fach.themen.flatMap((t) => t.karten).filter((k) => k.typ === "begriff");
  ok(begriffKarten.length === 0 || begriffKarten.length >= 3, `${F}: 0 oder mind. 3 Begriffe (für Auswahl)`);
  // Erklär-Folien: Titel, Inhalt, Beispielrechnungen und Check
  for (const th of fach.themen) for (const fo of th.erklaerung || []) {
    const E = `${F}/${th.id}/Erklärung «${fo.titel}»`;
    ok(fo.titel && (fo.text || fo.bild || fo.rechnung || fo.check), `${E}: Titel und Inhalt`);
    if (fo.bild) ok(/^<svg viewBox="-?[\d.]+ -?[\d.]+ [\d.]+ [\d.]+"/.test(fo.bild) && !/NaN|undefined/.test(fo.bild), `${E}: Bild ist ein gültiges SVG`);
    if (fo.rechnung) { const D = L.divSchritte(fo.rechnung.a, fo.rechnung.b); ok(fo.rechnung.bis === "alles" || (fo.rechnung.bis >= 0 && fo.rechnung.bis < L.divAblauf(D).length), `${E}: Beispielrechnung bis zu einem gültigen Schritt`); }
    if (fo.check) ok(fo.check.frage && fo.check.antwort && fo.check.falsch.length >= 2 && !fo.check.falsch.includes(fo.check.antwort), `${E}: Check mit einer richtigen und mind. zwei falschen Antworten`);
    ok(!/[\u2013\u2014]/.test(JSON.stringify(fo).replace(/<svg[^]*?<\/svg>/g, "")), `${E}: keine langen Gedankenstriche`);
  }
  for (const th of fach.themen) if (th.erklaerung) ok(th.erklaerung.some((fo) => fo.check), `${F}/${th.id}: Erklärung endet mit einem Check`);
}

// ---------- Mathe: schriftlich dividieren, unabhängig nachgerechnet ----------
// Schriftliche Division als Zeichenkette, ohne den Code der App
function langDivision(a, b) {
  const d = String(a); let i = 0, teil = Number(d[0]);
  while (teil < b && i < d.length - 1) { i++; teil = teil * 10 + Number(d[i]); }
  const out = [];
  for (;;) { const z = Math.floor(teil / b); out.push([teil, z, z * b, teil - z * b]); if (i === d.length - 1) break; i++; teil = (teil - z * b) * 10 + Number(d[i]); }
  return out;
}
const zahlAus = (txt) => Number(String(txt).replace(/[\s\u00a0]/g, ""));
{
  ok(JSON.stringify(langDivision(4218, 6)) === "[[42,7,42,0],[1,0,0,1],[18,3,18,0]]", "Beispiel 4218 : 6 von Hand");
  for (const [a, b] of [[4218, 6], [157, 4], [989, 43], [864, 12], [100000, 7], [12, 5], [7007, 7], [98765, 99]]) {
    const D = L.divSchritte(a, b);
    ok(D.quotient === Math.floor(a / b) && D.rest === a % b, `${a} : ${b} = ${Math.floor(a / b)} Rest ${a % b}`);
    ok(JSON.stringify(D.schritte.map((s) => [s.teil, s.ziffer, s.produkt, s.diff])) === JSON.stringify(langDivision(a, b)), `${a} : ${b}: Schritte wie von Hand`);
    const ab = L.divAblauf(D);
    ok(ab.length === 1 + 4 * D.schritte.length, `${a} : ${b}: Start, je Schritt Teilen, Mal, Minus, Runter (außer am Ende), Fertig`);
  }
  ok(L.zahlText(4218) === "4218" && L.zahlText(12500) === "12\u00a0500" && L.zahlText(1234567) === "1\u00a0234\u00a0567", "Zahlen wie im Schulbuch");
}
// ---------- Geometrie: aus den Koordinaten unabhängig nachgeprüft ----------
const amRand = (P) => Math.abs(P[0]) < 1e-9 || Math.abs(P[1]) < 1e-9 || Math.abs(P[0] - L.GEO.C) < 1e-9 || Math.abs(P[1] - L.GEO.Z) < 1e-9;
const gleich = (P, Q) => Math.abs(P[0] - Q[0]) < 1e-9 && Math.abs(P[1] - Q[1]) < 1e-9;
const lageAus = (a, b) => (a[0] * b[0] + a[1] * b[1] === 0 ? "senkrecht" : a[0] * b[1] - a[1] * b[0] === 0 ? "parallel" : "schraeg");
function pruefeGeo(teil, t, T) {
  ok(/^<svg viewBox="0 0 \d+ \d+"/.test(t.bild) && !/NaN|undefined|Infinity/.test(t.bild), `${T}: Bild ist ein gültiges SVG`);
  const g = t.geo;
  if (t.modus === "linie-wahl") {
    const [a, b] = g.von, typ = amRand(a) && amRand(b) ? "Gerade" : amRand(a) || amRand(b) ? "Strahl" : "Strecke";
    ok(typ === g.typ && t.loesung === typ + " AB", `${T}: Linie ist wirklich eine ${g.typ}`);
    if (typ === "Strecke") ok((gleich(a, g.A) && gleich(b, g.B)) || (gleich(a, g.B) && gleich(b, g.A)), `${T}: Strecke endet an A und B`);
    if (typ === "Strahl") ok(gleich(a, g.A) && !amRand(g.B), `${T}: Strahl beginnt bei A und läuft über B hinaus`);
  }
  if (t.modus === "linie-zaehlen") {
    const art = ([a, b]) => (amRand(a) && amRand(b) ? "Gerade" : amRand(a) || amRand(b) ? "Strahl" : "Strecke");
    ok(g.linien.every((l) => art(l.von) === l.typ), `${T}: jede Linie hat die Enden ihrer Art`);
    ok(t.loesung === g.linien.filter((l) => l.typ === g.frageTyp).length && g.linien.length >= 3, `${T}: richtig gezählt`);
  }
  if (t.modus === "lage-wahl") {
    const [a, b] = g.linien, lage = lageAus(a.d, b.d);
    ok(lage === g.lage && t.loesung === t.optionen[["senkrecht", "parallel", "schraeg"].indexOf(lage)], `${T}: Lage ${lage} stimmt`);
    if (lage === "parallel") ok((b.p[0] - a.p[0]) * a.d[1] - (b.p[1] - a.p[1]) * a.d[0] !== 0, `${T}: zwei verschiedene Parallelen`);
    if (lage === "schraeg") { const c = Math.abs(a.d[0] * b.d[0] + a.d[1] * b.d[1]) / Math.hypot(...a.d) / Math.hypot(...b.d); ok(c > 0.4 && c < 0.93, `${T}: deutlich schräg, nicht fast senkrecht oder fast parallel`); }
  }
  if (t.modus === "welche-wahl") {
    const [gg, ...rest] = g.linien;
    const passen = rest.filter((l) => lageAus(gg.d, l.d) === g.nach).map((l) => l.name);
    ok(passen.length === 1 && passen[0] === t.loesung, `${T}: genau eine Gerade ist ${g.nach} zu g (${passen.join(",")})`);
  }
  if (t.modus === "abstand-zahl" || t.modus === "abstand-parallel") {
    const quer = g.waag ? (g.punkt ? g.punkt.y : g.h[1]) : g.punkt ? g.punkt.x : g.h[0];
    ok(Math.abs(t.loesung - Math.abs(quer - g.lage) / 2) < 1e-9 && L.check(t, String(t.loesung).replace(".", ",")).ok, `${T}: Abstand ${t.loesung} cm stimmt und wird mit Komma angenommen`);
  }
  if (t.modus === "abstand-wahl") {
    const senk = g.linien.map(([P, Q], i) => ({ nr: String(i + 1), senk: g.waag ? P[0] === Q[0] : P[1] === Q[1] }));
    ok(senk.filter((x) => x.senk).length === 1 && senk.find((x) => x.senk).nr === t.loesung, `${T}: nur der richtige Weg steht senkrecht auf g`);
  }
}
function pruefeMathe(fach, teil, t, T) {
  const k = teil.karte;
  const bereich = (x, v) => { const [u, o] = [].concat(x); return v >= u && v <= (o == null ? u : o); };
  if (t.art === "division" || t.art === "ergebnis") {
    const [a, b] = t.text.split(" : ").map(zahlAus);
    ok(t.loesung.q === Math.floor(a / b) && t.loesung.r === a % b, `${T}: Ergebnis stimmt (${a} : ${b})`);
    ok(bereich(k.stellen, String(a).length) && bereich(k.divisor, b) && b % 10 !== 0, `${T}: Zahlen passen zur Karte (${a} : ${b})`);
    const hand = langDivision(a, b), nullDrin = hand.some((x) => x[1] === 0);
    if (k.rest === true) ok(a % b > 0, `${T}: mit Rest`);
    if (k.rest === false) ok(a % b === 0, `${T}: ohne Rest`);
    if (k.null === true) ok(nullDrin, `${T}: mit 0 im Ergebnis`);
    if (k.null === false) ok(!nullDrin, `${T}: ohne 0 im Ergebnis`);
    const anfang = String(hand[0][0]).length;
    if (k.anfang === "gross") ok(anfang === String(b).length, `${T}: Anfang so lang wie der Divisor`);
    if (k.anfang === "klein") ok(anfang === String(b).length + 1, `${T}: Anfang eine Stelle länger`);
    ok(L.check(t, { q: String(a / b | 0), r: a % b ? String(a % b) : "" }).ok, `${T}: richtige Antwort angenommen`);
    ok(!L.check(t, { q: String((a / b | 0) + 1), r: "" }).ok && !L.check(t, { q: "", r: "" }).ok, `${T}: falsche oder leere Antwort abgelehnt`);
    if (a % b) ok(!L.check(t, { q: String(a / b | 0), r: "" }).ok, `${T}: ohne Rest abgelehnt`);
    else ok(L.check(t, { q: String(a / b | 0), r: "0" }).ok, `${T}: Rest 0 gilt wie leer`);
    if (t.art === "division") {
      // Werkstatt einmal ganz durchspielen: jede richtige Eingabe passt, jede falsche wird abgelehnt
      ok(t.ablauf.length === 1 + 4 * hand.length, `${T}: Ablauf hat alle Schritte`);
      let alles = true, abgelehnt = true;
      t.ablauf.forEach((m, pos) => {
        if (m.typ === "fertig") return;
        const richtig = m.typ === "start" ? String(hand[0][0]) : m.typ === "runter" ? "runter" : String(m.wert);
        if (!L.divPruefe(t, pos, richtig).ok) alles = false;
        if (m.typ === "ziffer" || m.typ === "produkt" || m.typ === "diff") { const f = L.divPruefe(t, pos, String(m.wert + 1)); if (f.ok || !f.text) abgelehnt = false; }
        if (m.typ === "ziffer") { const h = hand[m.s]; if (h[1] !== m.wert) alles = false; }
      });
      ok(alles, `${T}: richtige Eingaben werden angenommen`);
      ok(abgelehnt, `${T}: falsche Eingaben werden mit Hinweis abgelehnt`);
      ok(t.anfaenge.includes(hand[0][0]) && t.anfaenge.length >= 2, `${T}: Anfang ist unter den Wahlmöglichkeiten`);
    }
    return;
  }
  if (t.art === "detektiv") {
    const Ly = t.layout, b = Ly.b, S = Ly.schritte;
    const falsch = [];
    if (Ly.quotientText !== S.map((s) => s.ziffer).join("")) falsch.push("q");
    let kette = true;
    S.forEach((s, i) => {
      if (s.produkt !== s.ziffer * b) falsch.push("p" + i);
      if (s.diff !== s.teil - s.produkt) falsch.push("d" + i);
      if (s.ziffer !== Math.floor(s.teil / b) && !falsch.includes("p" + i)) kette = false;
      if (i > 0 && s.teil !== S[i - 1].diff * 10 + Ly.ziffern[s.ende]) kette = false;
    });
    ok(kette, `${T}: alles außer dem Fehler ist folgerichtig gerechnet`);
    ok(falsch.length === 1 && falsch[0] === t.loesung, `${T}: genau ein Fehler, und zwar in ${t.loesung} (${falsch.join(",")})`);
    const a = Number(Ly.ziffern.join(""));
    ok(t.richtig === L.ergebnisText(Math.floor(a / b), a % b), `${T}: richtiges Ergebnis in der Erklärung`);
    ok(L.check(t, t.loesung).ok && t.zeilen.filter((z) => z !== t.loesung).every((z) => !L.check(t, z).ok), `${T}: nur die Fehlerzeile zählt`);
    if (k.fehler) ok(k.fehler.includes(t.fehlerArt), `${T}: Fehlerart passt zur Karte`);
    return;
  }
  if (t.modus === "ueberschlag-wahl") {
    const [a, b] = t.text.split(" : ").map(zahlAus), q = a / b;
    ok(q === Math.floor(q), `${T}: geht glatt auf`);
    const nah = t.optionen.filter((o) => Math.abs(Math.log10(zahlAus(o) / q)) < 0.3);
    ok(nah.length === 1 && nah[0] === t.loesung, `${T}: genau eine Option passt zur Größe von ${q}`);
    return;
  }
  if (t.modus === "plausibel") {
    const m = t.text.match(/^(.*) : (\d+) = (.*)$/); const a = zahlAus(m[1]), b = Number(m[2]), x = zahlAus(m[3]);
    ok(t.loesung === (x === a / b), `${T}: Stimmt genau dann, wenn das Ergebnis stimmt`);
    if (!t.loesung) ok(x * 5 < a / b || x > (a / b) * 5, `${T}: falsches Ergebnis ist per Überschlag erkennbar`);
    return;
  }
  if (t.modus === "umkehr") {
    const m = t.text.match(/^☐ : (\d+) = ([\d\s\u00a0]+?)(?: Rest (\d+))?$/);
    ok(!!m, `${T}: Aufgabe lesbar (${t.text})`); if (!m) return;
    const b = Number(m[1]), q = zahlAus(m[2]), r = Number(m[3] || 0);
    ok(r < b && t.loesung === q * b + r && Math.floor(t.loesung / b) === q && t.loesung % b === r, `${T}: fehlende Zahl stimmt`);
    return;
  }
  if (t.modus === "kopf") {
    const [a, b] = t.text.replace(" = ?", "").split(" : ").map(zahlAus);
    ok(t.loesung === a / b && a % b === 0, `${T}: Kopfrechnung stimmt (${a} : ${b})`);
    return;
  }
  if (t.modus === "sach") {
    const muster = new RegExp("^" + k.text.replace(/[.*+?^$()|[\]\\]/g, "\\$&").replace(/\{(?!a\}|b\})/g, "\\{").replace("{a}", "([\\d\\s\\u00a0]+)").replace("{b}", "([\\d\\s\\u00a0]+)") + "$");
    const m = t.text.match(muster);
    ok(!!m, `${T}: Zahlen im Text gefunden`); if (!m) return;
    const posA = k.text.indexOf("{a}"), posB = k.text.indexOf("{b}");
    const a = zahlAus(posA < posB ? m[1] : m[2]), b = zahlAus(posA < posB ? m[2] : m[1]);
    ok(bereich(k.a, a) && bereich(k.b, b), `${T}: Zahlen im Bereich (${a}, ${b})`);
    const q = Math.floor(a / b), r = a % b;
    if (k.rest === true) ok(r > 0, `${T}: es bleibt ein Rest`);
    if (k.rest === false) ok(r === 0, `${T}: geht glatt auf`);
    ok(t.loesung === (k.antwort === "r" ? r : k.antwort === "auf" ? q + 1 : q), `${T}: Antwort stimmt (${a} : ${b}, ${k.antwort})`);
    return;
  }
  if (t.modus === "passt-wahl" || t.modus === "passt-zahl") {
    const m = t.frage.match(/die (\d+) in (\d+)\?/); const b = Number(m[1]), n = Number(m[2]);
    ok(n < 10 * b && String(t.loesung) === String(Math.floor(n / b)), `${T}: ${b} passt ${Math.floor(n / b)}-mal in ${n}`);
    if (t.optionen) ok(t.optionen.filter((o) => Number(o) * b <= n && (Number(o) + 1) * b > n).length === 1, `${T}: genau eine Option passt`);
  }
}

// ---------- Figuren (figuren.js): alles aus den angezeigten Angaben nachgerechnet, ohne den Code der App ----------
const pkt = (s) => [...String(s).matchAll(/([A-Z]'*)?\((\d+)\|(\d+)\)/g)].map((m) => ({ n: m[1] || "", p: [Number(m[2]), Number(m[3])] }));
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const nah = (a, b) => Math.abs(a - b) < 1e-6;
// Spiegeln an der Geraden durch E und F über den Lotfußpunkt (Gleitkomma, anderer Weg als in der App)
function lotSpiegel(Q, E, F) { const w = Math.atan2(F[1] - E[1], F[0] - E[0]), c = Math.cos(2 * w), s = Math.sin(2 * w), x = Q[0] - E[0], y = Q[1] - E[1]; return [E[0] + c * x + s * y, E[1] + s * x - c * y]; }
const gleichP = (a, b) => dist(a, b) < 1e-6;
const ecken4 = (p) => p.map((q, i) => [p[(i + 1) % 4][0] - q[0], p[(i + 1) % 4][1] - q[1]]);
// Vierecke über Winkel und Längen einordnen
function namenUnabhaengig(p) {
  const s = ecken4(p), l = s.map((v) => Math.hypot(...v)), w = s.map((v) => Math.atan2(v[1], v[0]));
  const par = (a, b) => Math.abs(Math.sin(w[a] - w[b])) < 1e-9, recht = [0, 1, 2, 3].every((i) => Math.abs(Math.cos(w[i] - w[(i + 1) % 4])) < 1e-9), alle = l.every((x) => nah(x, l[0]));
  const out = []; const p1 = par(0, 2), p2 = par(1, 3);
  if (recht && alle) out.push("Quadrat"); if (recht) out.push("Rechteck"); if (alle) out.push("Raute"); if (p1 && p2) out.push("Parallelogramm");
  if ((nah(l[0], l[1]) && nah(l[2], l[3])) || (nah(l[1], l[2]) && nah(l[3], l[0]))) out.push("Drachenviereck"); if (p1 || p2) out.push("Trapez");
  return out;
}
// Symmetrieachsen durch Ausprobieren: alle Richtungen durch den Schwerpunkt und Ecken oder Kantenmitten, Kanten müssen auf Kanten fallen
function achsenUnabhaengig(p) {
  const n = p.length, M = [p.reduce((a, q) => a + q[0], 0) / n, p.reduce((a, q) => a + q[1], 0) / n];
  const kanten = p.map((q, i) => [q, p[(i + 1) % n]]), gleichK = (a, b) => (gleichP(a[0], b[0]) && gleichP(a[1], b[1])) || (gleichP(a[0], b[1]) && gleichP(a[1], b[0]));
  const kand = p.concat(kanten.map(([a, b]) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2])).filter((q) => !gleichP(q, M)).map((q) => ((Math.atan2(q[1] - M[1], q[0] - M[0]) % Math.PI) + Math.PI) % Math.PI);
  const out = [];
  for (const w of kand) { const F2 = [M[0] + Math.cos(w), M[1] + Math.sin(w)]; if (out.some((o) => Math.abs(Math.sin(o - w)) < 1e-6)) continue; if (kanten.every((k) => { const b = k.map((q) => lotSpiegel(q, M, F2)); return kanten.some((z) => gleichK(b, z)); })) out.push(w); }
  return { achsen: out, M };
}
const halbeDrehung = (p) => { const n = p.length, M = [p.reduce((a, q) => a + q[0], 0) / n, p.reduce((a, q) => a + q[1], 0) / n]; const K = p.map((q, i) => [q, p[(i + 1) % n]]); return K.every(([a, b]) => K.some(([c, d]) => gleichP([2 * M[0] - a[0], 2 * M[1] - a[1]], c) && gleichP([2 * M[0] - b[0], 2 * M[1] - b[1]], d))); };
function pruefeFigur(teil, t, T) {
  const k = teil.karte, g = t.geo || {};
  for (const b of [t.bild, t.loesungBild]) if (b) ok(/^<svg viewBox="0 0 \d+ \d+"/.test(b) && !/NaN|undefined|Infinity/.test(b), `${T}: Bild ist ein gültiges SVG`);
  if (t.art === "gitter") {
    ok(t.schritte.length === t.loesung.length && t.loesung.every((p, i) => p && t.schritte[i].erlaubt.includes(p.join(","))), `${T}: Lösung ist erlaubt`);
    ok(L.check(t, t.loesung).ok && !L.check(t, t.schritte.map(() => null)).ok, `${T}: Lösung angenommen, leer abgelehnt`);
    ok(t.schritte.every((s) => s.erlaubt.every((x) => { const [a, b] = x.split(",").map(Number); return a >= 0 && b >= 0 && a <= t.g.X && b <= t.g.Y; })), `${T}: alles liegt im Gitter`);
    for (const o of [{}, { loesung: true }, { gut: true }]) ok(!/NaN|undefined|Infinity/.test(L.FIG.gitterSvg(t, o.gut ? t.loesung : t.schritte.map((_, i) => (i ? null : t.loesung[0])), o)), `${T}: Zeichnung gültig`);
    const [ax, ay] = L.FIG.gitterAnteil(t.g, t.loesung[0]); ok(L.FIG.gitterPunkt(t.g, ax + 0.008, ay - 0.008).join() === t.loesung[0].join(), `${T}: Antippen trifft den nächsten Gitterpunkt`);
    // alle Gitterpunkte durchprobieren: nur die mathematisch richtigen dürfen gelten
    const alle = []; for (let x = 0; x <= t.g.X; x++) for (let y = 0; y <= t.g.Y; y++) alle.push([x, y]);
    const nur = (i, f, was) => ok(alle.every((q) => t.schritte[i].erlaubt.includes(q.join(",")) === f(q)), `${T}: genau ${was} gelten`);
    if (t.modus === "punkt-setzen") { const p = pkt(t.frage)[0].p; nur(0, (q) => gleichP(q, p), "der genannte Punkt"); if (p[0] !== p[1] && p[1] <= t.g.X && p[0] <= t.g.Y) ok(/vertauscht/.test(L.check(t, [[p[1], p[0]]]).hinweis), `${T}: Hinweis bei vertauschten Koordinaten`); }
    if (t.modus === "punkte-setzen") { const ps = pkt(t.text); ok(ps.length === 4, `${T}: vier Punkte`); ps.forEach((x, i) => { ok(t.schritte[i].name === x.n, `${T}: Reihenfolge`); nur(i, (q) => gleichP(q, x.p), "die genannten Punkte"); }); ok(t.erklaerung.includes(namenUnabhaengig(ps.map((x) => x.p))[0]), `${T}: Figur richtig benannt`); }
    if (t.modus === "gerade-setzen") { const d = g.g.d, w0 = Math.atan2(d[1], d[0]); ok(t.frage.includes(g.lage), `${T}: Frage nennt die Lage`); nur(0, (q) => !gleichP(q, g.Q) && Math.abs((g.lage === "parallel" ? Math.sin : Math.cos)(Math.atan2(q[1] - g.Q[1], q[0] - g.Q[0]) - w0)) < 1e-9, "die Punkte auf h"); ok(Math.abs(Math.sin(Math.atan2(g.Q[1] - g.g.p[1], g.Q[0] - g.g.p[0]) - w0)) * dist(g.Q, g.g.p) > 1, `${T}: P liegt nicht auf g`); }
    if (t.modus === "spiegel-eins" || t.modus === "spiegel-figur") g.p.forEach((p, i) => { const z = g.Z ? [2 * g.Z[0] - p[0], 2 * g.Z[1] - p[1]] : lotSpiegel(p, g.g.p, [g.g.p[0] + g.g.d[0], g.g.p[1] + g.g.d[1]]); nur(i, (q) => gleichP(q, z), "die Spiegelpunkte"); ok(t.erklaerung.includes(t.schritte[i].name + "(" + t.loesung[i].join("|") + ")") , `${T}: Erklärung nennt ${t.schritte[i].name}`); });
    if (t.modus === "achse-setzen") { const A = achsenUnabhaengig(g.p); ok(A.achsen.length >= 1, `${T}: Figur hat eine Achse`); const auf = (q, w) => Math.abs(Math.sin(Math.atan2(q[1] - A.M[1], q[0] - A.M[0]) - w)) * dist(q, A.M) < 1e-6; let gut = true; for (const a of alle) for (const b of alle) if ((a[0] * 7 + a[1] * 3 + b[0] * 5 + b[1]) % 9 === 0 && L.check(t, [a, b]).ok !== (!gleichP(a, b) && A.achsen.some((w) => auf(a, w) && auf(b, w)))) gut = false; ok(gut, `${T}: genau zwei Punkte auf einer Symmetrieachse gelten`); }
    if (t.modus === "zentrum-setzen") ok(g.p.every((p, i) => gleichP([(p[0] + g.q[i][0]) / 2, (p[1] + g.q[i][1]) / 2], t.loesung[0])) && t.schritte[0].erlaubt.length === 1, `${T}: Z ist die Mitte aller Verbindungen`);
    if (t.modus === "ergaenze-setzen") { const art = (t.frage.match(/Parallelogramm|Rechteck|Raute|Quadrat/) || [])[0]; ok(namenUnabhaengig(g.p.slice(0, 3).concat([t.loesung[0]]))[0] === art, `${T}: mit D entsteht ${art}`); ok(alle.filter((q) => !g.p.slice(0, 3).some((z) => gleichP(z, q)) && namenUnabhaengig(g.p.slice(0, 3).concat([q])).includes(art)).length === 1, `${T}: nur ein D passt`); }
    if (t.modus === "kreis-setzen") { const M = pkt(t.frage)[0].p, z = Number(t.frage.match(/= (\d+) cm/)[1]), r = /Durchmesser/.test(t.frage) ? z / 2 : z; nur(0, (q) => gleichP(q, M), "der Mittelpunkt"); nur(1, (q) => nah(dist(q, M), r), "die Punkte auf dem Kreis"); ok(M[0] - r >= 0 && M[1] - r >= 0 && M[0] + r <= t.g.X && M[1] + r <= t.g.Y, `${T}: Kreis passt ins Bild`); }
    return;
  }
  if (t.art === "koord") {
    const [x, y] = t.loesung; ok(Number.isInteger(x) && Number.isInteger(y) && x >= 0 && y >= 0 && t.name, `${T}: ganze Koordinaten`);
    ok(L.check(t, { x: String(x), y: " " + y }).ok && !L.check(t, { x: String(x + 1), y: String(y) }).ok && L.check(t, { x: "", y: String(y) }).leer, `${T}: Koordinaten geprüft`);
    if (x !== y) ok(/Reihenfolge/.test(L.check(t, { x: String(y), y: String(x) }).hinweis), `${T}: Hinweis beim Vertauschen`);
    if (t.modus === "punkt-lesen") ok(gleichP(g.p, t.loesung), `${T}: gezeichneter Punkt`);
    if (t.modus === "zentrum-lesen") ok(g.p.every((p, i) => gleichP([(p[0] + g.q[i][0]) / 2, (p[1] + g.q[i][1]) / 2], t.loesung)), `${T}: Z ist die Mitte`);
  }
  if (t.modus === "papier") {
    const txt = t.papier.schritte.join(" "), P0 = {}; pkt(txt).forEach((x) => { P0[x.n] = x.p; });
    ok(t.papier.schritte.length >= 2 && t.papier.material.length >= 1 && t.loesungBild, `${T}: Schritte, Material und Lösungsbild`);
    if (k.form !== "weit" && k.form !== "linien" && k.form !== "viereck") { const m = txt.match(/x-Achse bis (\d+), y-Achse bis (\d+)/); ok(m && Object.values(P0).concat(t.art === "koord" ? [t.loesung] : []).every((p) => p[0] <= Number(m[1]) && p[1] <= Number(m[2])) && Number(m[1]) <= 12, `${T}: alles passt ins Koordinatensystem`); }
    if (t.art === "selbst") { ok(t.liste.length >= 3 && L.check(t, "ja").ok && L.check(t, "fast").fast && !L.check(t, "nein").ok, `${T}: Selbst-Check`); return; }
    if (k.form === "schnitt") { const d = [P0.B[0] - P0.A[0], P0.B[1] - P0.A[1]], S = t.loesung, w = Math.atan2(S[1] - P0.P[1], S[0] - P0.P[0]) - Math.atan2(d[1], d[0]); ok((/x-Achse\?/.test(t.frage) ? S[1] : S[0]) === 0 && Math.abs((/parallel zu g/.test(txt) ? Math.sin : Math.cos)(w)) < 1e-9, `${T}: Schnittpunkt stimmt`); }
    if (k.form === "achse") { const n = t.name[0]; ok(gleichP(lotSpiegel(P0[n], P0.E, P0.F), t.loesung), `${T}: Spiegelpunkt stimmt`); ok(/C'/.test(t.frage), `${T}: Frage passt`); }
    if (k.form === "punkt") { const n = t.name[0]; ok(gleichP([2 * P0.Z[0] - P0[n][0], 2 * P0.Z[1] - P0[n][1]], t.loesung), `${T}: Spiegelpunkt stimmt`); }
    if (k.form === "schatz") { const b = lotSpiegel(P0.B, P0.E, P0.F); ok(gleichP([2 * P0.Z[0] - b[0], 2 * P0.Z[1] - b[1]], t.loesung), `${T}: Schatz stimmt`); }
    if (k.form === "diagonalen") { const { A, B, C, D } = P0; ok(gleichP([(A[0] + C[0]) / 2, (A[1] + C[1]) / 2], t.loesung) && gleichP([(B[0] + D[0]) / 2, (B[1] + D[1]) / 2], t.loesung), `${T}: Schnittpunkt der Diagonalen`); }
    if (k.form === "figur") ok(namenUnabhaengig([P0.A, P0.B, P0.C, P0.D])[0] === t.loesung, `${T}: Figur ${t.loesung}`);
    if (k.form === "kreis") { const z = Number(txt.match(/(?:Durchmesser|Radius) (\d+) cm/)[1]), r = /Durchmesser/.test(txt) ? z / 2 : z, auf = ["A", "B", "C"].filter((n) => nah(dist(P0[n], P0.M), r)); ok(auf.length === 1 && auf[0] === t.loesung && ["A", "B", "C"].every((n) => n === auf[0] || Math.abs(dist(P0[n], P0.M) - r) > 0.25), `${T}: genau ein Punkt liegt auf dem Kreis`); }
    if (k.form === "zweikreise") { const a = Number(txt.match(/Durchmesser (\d+) cm/)[1]) / 2, b = Number(txt.match(/Radius (\d+) cm/)[1]), d = dist(P0.P, P0.Q); ok(t.loesung === (d < a + b && d > Math.abs(a - b) ? 2 : 0) && Math.abs(d - a - b) > 0.5 && Math.abs(d - Math.abs(a - b)) > 0.5, `${T}: Zahl der Schnittpunkte`); }
    return;
  }
  switch (t.modus) {
    case "punkt-wahl": ok(t.loesung === `(${g.p.join("|")})`, `${T}: Koordinaten stimmen`); break;
    case "achsenlaenge": { const ps = pkt(t.text); ok(t.loesung === Math.max(...ps.map((x) => x.p[/x-Achse/.test(t.frage) ? 0 : 1])), `${T}: größte Koordinate`); break; }
    case "folge-wahl": { const w = {}; const z = t.text.replace("Es gilt: ", "").split(" und ").map((x) => x.split(" ")); w[z[0][0]] = 0; z.forEach(([a, s, b]) => { w[b] = (w[a] + (s === "⊥" ? 90 : 0)) % 180; }); const [, a, b] = t.frage.match(/liegen (\w) und (\w)/); ok(t.loesung.startsWith(`${a} ${w[a] === w[b] ? "∥" : "⊥"} ${b}`), `${T}: Lage aus den Winkeln`); break; }
    case "spiegel-fehler": { const soll = g.p.map((p) => (g.Z ? [2 * g.Z[0] - p[0], 2 * g.Z[1] - p[1]] : lotSpiegel(p, g.g.p, [g.g.p[0] + g.g.d[0], g.g.p[1] + g.g.d[1]]))); const f = soll.map((z, i) => (gleichP(z, g.q[i]) ? "" : "ABC"[i])).filter(Boolean); ok(f.length <= 1 && t.loesung === (f.length ? f[0] + "' ist falsch" : "Alles ist richtig"), `${T}: Fehler stimmt (${f})`); break; }
    case "achsen-zaehlen": ok(Number(t.loesung) === achsenUnabhaengig(g.p).achsen.length, `${T}: Zahl der Symmetrieachsen`); break;
    case "achse-wahl": { const A = achsenUnabhaengig(g.p).achsen, r = g.linien.map((d) => A.some((w) => Math.abs(Math.sin(Math.atan2(d[1], d[0]) - w)) < 1e-6)); ok(r.filter(Boolean).length === 1 && "abc"[r.indexOf(true)] === t.loesung && g.linien.length === 3, `${T}: genau eine Gerade ist Symmetrieachse`); break; }
    case "symart-wahl": { const a = achsenUnabhaengig(g.p).achsen.length > 0, z = halbeDrehung(g.p); ok(t.loesung === (a && z ? "achsen- und punktsymmetrisch" : a ? "nur achsensymmetrisch" : z ? "nur punktsymmetrisch" : "keins von beiden"), `${T}: Symmetrie stimmt`); break; }
    case "viereck-wahl": ok(namenUnabhaengig(g.p)[0] === t.loesung, `${T}: genauester Name`); break;
    case "viereck-namen": ok(namenUnabhaengig(g.p).slice().sort().join() === t.loesung.slice().sort().join() && t.loesung.length >= 2, `${T}: alle Namen`); break;
    case "kreisname-wahl": ok(["Radius", "Durchmesser", "Mittelpunkt", "Kreislinie"][g.teil] === t.loesung, `${T}: Teil des Kreises`); break;
    case "kreislage-bild": case "kreislage-kopf": { const [M, A] = pkt(t.text).map((x) => x.p), r = Number(t.text.match(/r = (\d+) cm/)[1]), d = dist(M, A); ok(t.loesung === (nah(d, r) ? "auf dem Kreis" : d < r ? "innerhalb des Kreises" : "außerhalb des Kreises"), `${T}: Lage von A`); break; }
    case "kreis-rechnen": { const z = Number(t.text.match(/= ([\d,]+) /)[1].replace(",", ".")); ok(nah(t.loesung, /Durchmesser\?/.test(t.frage) ? 2 * z : z / 2) && L.check(t, String(t.loesung).replace(".", ",")).ok, `${T}: Radius und Durchmesser`); break; }
    case "punkt-lesen": case "zentrum-lesen": break;
    default: ok(false, `${T}: ungeprüfte Aufgabenart ${t.modus}`);
  }
}

// ---------- Gradnetz, Himmelsrichtungen, Skizzen, Maßstab, Erklär-Aufgaben: unabhängig nachgeprüft ----------
const HR = { Norden: [0, -1], Nordosten: [1, -1], Osten: [1, 0], Südosten: [1, 1], Süden: [0, 1], Südwesten: [-1, 1], Westen: [-1, 0], Nordwesten: [-1, -1] };
const HK = { N: "Norden", NO: "Nordosten", O: "Osten", SO: "Südosten", S: "Süden", SW: "Südwesten", W: "Westen", NW: "Nordwesten" };
const richtungAus = (dx, dy) => Object.keys(HR).find((n) => (dx === 0 || dy === 0 || Math.abs(dx) === Math.abs(dy)) && HR[n][0] === Math.sign(dx) && HR[n][1] === Math.sign(dy));
const winkel = (n) => Object.keys(HR).indexOf(n) * 45;
const gradAus = (x) => { const m = x.match(/^(\d+)° ([NS]) \/ (\d+)° ([WO])$/); return m && [Number(m[1]) * (m[2] === "N" ? 1 : -1), Number(m[3]) * (m[4] === "O" ? 1 : -1)]; };
function pruefeOrt(teil, t, T) {
  const g = t.geo || {}, k = teil.karte;
  for (const b of [t.bild, t.loesungBild]) if (b) ok(/^<svg viewBox="0 0 \d+ \d+"/.test(b) && !/NaN|undefined|Infinity/.test(b), `${T}: Bild ist ein gültiges SVG`);
  ok(!/undefined|NaN/.test(JSON.stringify([t.frage, t.text, t.optionen, t.tipp, t.erklaerung])), `${T}: Texte ohne Lücken im Code`);
  switch (t.modus) {
    case "grad-wahl": { const p = gradAus(t.loesung); ok(p && p[0] === g.b && p[1] === g.l && t.optionen.length === 4 && t.optionen.every(gradAus), `${T}: Koordinaten stimmen`); break; }
    case "grad-finden": { const p = gradAus(t.frage.match(/bei (.*)\?/)[1]); ok("ABCD"[g.orte.findIndex((q) => q[0] === p[0] && q[1] === p[1])] === t.loesung && new Set(g.orte.map(String)).size === 4, `${T}: genau ein Punkt liegt dort`); break; }
    case "grad-bauen": ok(t.loesung.join(" ") === `${Math.abs(g.b)} ${g.b > 0 ? "N" : "S"} ${Math.abs(g.l)} ${g.l > 0 ? "O" : "W"}`, `${T}: Koordinaten stimmen`); break;
    case "richtung-wahl": ok(winkel(t.loesung) === Number(t.bild.match(/translate\(200 158\) rotate\((\d+)\)/)[1]), `${T}: Pfeil zeigt nach ${t.loesung}`); break;
    case "richtung-kopf": {
      const n = Object.keys(HR).filter((x) => new RegExp(`(von|nach|zwischen|und) ${x}( |\\?)`).test(t.frage)).map(winkel), L0 = winkel(t.loesung);
      const soll = /gegenüber/.test(t.frage) ? (n[0] + 180) % 360 : /rechts/.test(t.frage) ? (n[0] + 90) % 360 : /links/.test(t.frage) ? (n[0] + 270) % 360 : null;
      ok(soll != null ? L0 === soll : n.length === 2 && n.every((w) => Math.min((w - L0 + 360) % 360, (L0 - w + 360) % 360) === 45), `${T}: ${t.loesung} stimmt`); break;
    }
    case "lagekarte-wahl": { const a = g.orte[0].c, z = g.orte[g.z].c; ok("im " + richtungAus(z[0] - a[0], z[1] - a[1]) === t.loesung, `${T}: Richtung stimmt`); break; }
    case "lagekarte-ort": { const a = g.orte[0].c, n = t.frage.match(/gehst nach ([^ .]+)\./)[1], da = g.orte.slice(1).filter((o) => richtungAus(o.c[0] - a[0], o.c[1] - a[1]) === n); ok(da.length === 1 && g.orte.indexOf(da[0]) === g.z, `${T}: genau ein Ort liegt dort`); break; }
    case "labyrinth": { let c = g.weg[0].slice(), w = g.buchst[c[1] * 5 + c[0]]; for (const s of t.text.match(/Dann: (.*)\./)[1].split(", ")) { c = [c[0] + HR[HK[s]][0], c[1] + HR[HK[s]][1]]; w += g.buchst[c[1] * 5 + c[0]]; } ok(w.toLowerCase() === t.loesung.toLowerCase() && !t.text.includes(t.loesung), `${T}: Weg ergibt ${t.loesung}`); break; }
    case "skizze": ok(t.papier.schritte.length === 4 && t.liste.length >= 5 && t.loesungBild && L.check(t, "ja").ok, `${T}: Skizze mit Prüfliste`); break;
    case "massstab-eins": case "massstab-strecke": { const m = zahlAus(t.text.match(/1 : ([\d\s\u00a0]+)/)[1]), cm = t.modus === "massstab-eins" ? 1 : Number(t.text.match(/misst du (\d+) cm/)[1]); ok(Math.abs(t.loesung * (t.einheit === "km" ? 100000 : 100) - m * cm) < 1e-6, `${T}: ${t.loesung} ${t.einheit}`); break; }
    case "erklaere": ok(k.punkte.length >= 3 && k.punkte.length <= 6 && k.muster.length > 80 && k.titel && t.liste.length === k.punkte.length && L.check(t, "fast").fast && !L.check(t, "nein").ok, `${T}: Punkte zum Vergleichen und Musterantwort`); break;
    default: ok(false, `${T}: ungeprüfte Aufgabenart ${t.modus}`);
  }
}

// ---------- Unabhängige Nachrechnung jeder Aufgabe ----------
// Erwartete Lösung direkt aus den Inhalten, ohne den Code des Generators.
function erwartet(fach, teil, modus, t) {
  const k = teil.karte;
  switch (modus) {
    case "begriff-wahl": case "begriff-schreiben": return k.begriff;
    case "erklaerung-wahl": return k.bedeutung;
    case "frage-wahl": case "frage-schreiben": return k.antwort;
    case "zahl": return k.antwort;
    case "wahr": return k.wahr;
    case "paar-wahl": return k.paare[teil.teil][1];
    case "gruppe-wahl": { const x = L.gruppenListe(k)[teil.teil][0]; return Object.keys(k.gruppen).find((g) => k.gruppen[g].includes(x)); }
    case "bild-wahl": case "bild-schreiben": { const nr = Number((t.frage.match(/Nummer (\d+)/) || [])[1]); return k.marken.find((m) => m.nr === nr).begriff; }
    case "bild-tippen": { const b = t.frage.replace("Tippe auf: ", ""); return k.marken.find((m) => m.begriff === b).nr; }
    case "welt-wahl": case "welt-schreiben": return k.gebiete.find((m) => m.nr === t.fig.markiert).begriff;
    case "welt-tippen": { const b = t.frage.replace("Tippe auf: ", ""); return k.gebiete.find((m) => m.begriff === b).nr; }
    case "reihe": return k.schritte;
    case "en-de-wahl": return k.de;
    case "de-en-wahl": case "de-en-schreiben": return k.en;
    case "satz-wahl": return (String(k.satz).match(/\{([^}]+)\}/) || [])[1];
    default: return undefined;
  }
}

let anzahl = 0;
for (const fach of FAECHER) {
  const teile = L.fachTeile(fach);
  const begriffe = L.alleBegriffe(fach);
  for (const teil of teile) for (const modus of new Set(L.modi(teil.karte))) for (let seed = 1; seed <= SEEDS; seed++) {
    const T = `${fach.id}/${teil.id}/${modus}/${seed}`;
    const t = L.makeTask(fach, teil.id, modus, seed);
    anzahl++;
    if (!t) { ok(false, `${T}: Aufgabe entsteht`); continue; }
    ok(JSON.stringify(t) === JSON.stringify(L.makeTask(fach, teil.id, modus, seed)), `${T}: gleicher Startwert, gleiche Aufgabe`);
    ok(t.frage && t.tipp && t.erklaerung, `${T}: Frage, Tipp und Erklärung vorhanden`);
    const e = erwartet(fach, teil, modus, t);
    if (ctx.LN_ORT.MODI[teil.karte.typ]) pruefeOrt(teil, t, T);
    else if (L.FIG.MODI[teil.karte.typ]) pruefeFigur(teil, t, T);
    else if (L.TYPEN.indexOf(teil.karte.typ) >= L.TYPEN.indexOf("linie")) pruefeGeo(teil, t, T);
    else if (L.TYPEN.indexOf(teil.karte.typ) >= L.TYPEN.indexOf("teilen")) pruefeMathe(fach, teil, t, T);
    if (e !== undefined) ok(JSON.stringify(t.loesung) === JSON.stringify(e), `${T}: Lösung stimmt mit Inhalt (${JSON.stringify(t.loesung)} statt ${JSON.stringify(e)})`);
    switch (t.art) {
      case "wahl": {
        ok(t.optionen.length >= 2, `${T}: mind. 2 Optionen`);
        ok(new Set(t.optionen.map(L.norm)).size === t.optionen.length, `${T}: Optionen verschieden`);
        ok(t.optionen.filter((o) => o === t.loesung).length === 1, `${T}: Lösung genau einmal unter den Optionen`);
        ok(L.check(t, t.loesung).ok, `${T}: richtige Option wird angenommen`);
        for (const o of t.optionen) if (o !== t.loesung) ok(!L.check(t, o).ok, `${T}: falsche Option «${o}» wird abgelehnt`);
        // Keine falsche Option darf inhaltlich ebenfalls richtig sein
        if (modus === "paar-wahl") { const links = teil.karte.paare[teil.teil][0]; ok(t.optionen.filter((o) => teil.karte.paare.some((p) => p[0] === links && p[1] === o)).length === 1, `${T}: nur eine passende Gruppe`); }
        if (modus === "gruppe-wahl") { const x = t.text; ok(t.optionen.filter((g) => teil.karte.gruppen[g].includes(x)).length === 1, `${T}: Merkmal passt nur zu einer Gruppe`); }
        if (modus === "satz-wahl") {
          ok(t.text.includes("___") && !t.text.includes("{"), `${T}: Lückensatz mit Lücke`);
          // falsche Optionen stammen aus der anderen Wortart, damit sie nicht auch passen
          const vk = L.vokabelnFach(fach);
          for (const o of t.optionen) if (o !== t.loesung) { const q = vk.find((x) => L.satzLuecke(x) === o); ok(!q || L.istVerb(q) !== L.istVerb(teil.karte), `${T}: «${o}» ist andere Wortart`); }
        }
        if (modus === "en-de-wahl" || modus === "de-en-wahl") ok(t.optionen.length === 4, `${T}: 4 Optionen`);
        if (modus === "begriff-wahl") ok(!t.optionen.some((o) => o !== t.loesung && L.norm(o) === L.norm(t.loesung)), `${T}: kein doppelter Begriff`);
        break;
      }
      case "gitter": case "koord": case "selbst": break; // oben in pruefeFigur
      case "mehr": {
        if (!teil.karte.gruppen) { ok(L.check(t, t.loesung).ok && !L.check(t, t.optionen).ok && !L.check(t, t.loesung.slice(1)).ok, `${T}: genau die passenden Namen`); break; }
        const g = teil.karte.gruppen[t.gruppe];
        ok(t.loesung.every((x) => g.includes(x)), `${T}: alle Lösungen gehören zu ${t.gruppe}`);
        ok(t.optionen.filter((x) => !t.loesung.includes(x)).every((x) => !g.includes(x)), `${T}: keine richtige Antwort fehlt in der Lösung`);
        ok(t.loesung.length >= 1 && t.optionen.length > t.loesung.length, `${T}: es gibt Richtige und Falsche`);
        ok(L.check(t, t.loesung).ok && !L.check(t, t.optionen).ok, `${T}: Prüfung mehrfach`);
        break;
      }
      case "paare": {
        for (const l of t.links) ok(teil.karte.paare.some((p) => p[0] === l && p[1] === t.loesung[l]), `${T}: Paar ${l} stimmt mit Inhalt`);
        ok(t.links.includes(teil.karte.paare[teil.teil][0]), `${T}: Fokus-Paar ist dabei`);
        ok(new Set(t.rechts).size === t.rechts.length && t.rechts.length === t.links.length, `${T}: rechte Seiten eindeutig`);
        ok(t.links.length >= 2, `${T}: mind. 2 Paare`);
        ok(L.check(t, t.loesung).ok, `${T}: richtige Zuordnung angenommen`);
        const tausch = Object.assign({}, t.loesung); const [a, b] = t.links; [tausch[a], tausch[b]] = [tausch[b], tausch[a]];
        ok(!L.check(t, tausch).ok, `${T}: vertauschte Zuordnung abgelehnt`);
        break;
      }
      case "reihe":
        ok(t.items.length === t.loesung.length && t.items.slice().sort().join("|") === t.loesung.slice().sort().join("|"), `${T}: gleiche Schritte`);
        ok(t.items.some((x, i) => x !== t.loesung[i]), `${T}: nicht schon richtig sortiert`);
        ok(L.check(t, t.loesung).ok && !L.check(t, t.items).ok, `${T}: Prüfung Reihenfolge`);
        break;
      case "luecke": {
        let i = 0; const satz = t.teile.map((x) => (x === null ? t.loesung[i++] : x)).join("");
        if (teil.karte.typ === "luecke") ok(satz === String(teil.karte.text).replace(/[{}]/g, ""), `${T}: Lösung ergibt den Text`);
        ok(t.loesung.every((w) => t.bank.includes(w)), `${T}: alle Wörter in der Wortbank`);
        ok(L.check(t, t.loesung).ok, `${T}: Prüfung Lücke`);
        if (t.loesung.length >= 2 && new Set(t.loesung).size > 1) ok(!L.check(t, t.loesung.slice().reverse()).ok, `${T}: vertauscht abgelehnt`);
        break;
      }
      case "schreiben": {
        const r = L.check(t, t.loesung);
        ok(r.ok && r.exakt, `${T}: genaue Schreibweise ist richtig und exakt`);
        if (t.sprache === "en") {
          const ohneBuchstabe = t.loesung.replace(/[A-Za-z](?=[^A-Za-z]*$)/, "");
          ok(!L.check(t, ohneBuchstabe).ok, `${T}: Englisch: ein Buchstabe fehlt ist falsch`);
          ok(!L.check(t, "").ok, `${T}: leer ist nicht richtig`);
          // andere Wörter gelten nicht, außer sie haben alle gezeigten Bedeutungen (dann stehen sie in t.auch)
          if (seed === 1) for (const v of L.vokabelnFach(fach)) if (v.en !== t.loesung && !(t.auch || []).includes(v.en)) ok(!L.check(t, v.en).ok, `${T}: anderes Wort «${v.en}» falsch`);
          break;
        }
        ok(L.check(t, t.loesung.toLowerCase()).ok, `${T}: klein geschrieben erkennbar`);
        ok(!L.check(t, "").ok, `${T}: leer ist nicht richtig`);
        for (const b of begriffe) if (L.kern(b) !== L.kern(t.loesung) && !(t.auch || []).some((a) => L.kern(a) === L.kern(b))) ok(!L.check(t, b).ok, `${T}: anderer Begriff «${b}» wird nicht angenommen`);
        break;
      }
      case "zahl":
        ok(L.check(t, String(t.loesung)).ok, `${T}: Zahl angenommen`);
        ok(!L.check(t, String(t.loesung + (t.toleranz || 0) + 1)).ok, `${T}: falsche Zahl abgelehnt`);
        break;
      case "wahr": {
        const w = teil.karte.typ === "wahr" ? teil.karte.wahr : t.loesung;
        ok(L.check(t, w).ok && !L.check(t, !w).ok, `${T}: wahr/falsch`);
        break;
      }
      case "division": case "ergebnis": case "detektiv": break; // oben in pruefeMathe
      case "tippen":
        ok(L.check(t, t.loesung).ok, `${T}: richtige Stelle angenommen`);
        for (const m of teil.karte.marken || teil.karte.gebiete) if (m.nr !== t.loesung) ok(!L.check(t, m.nr).ok, `${T}: falsche Stelle ${m.nr} abgelehnt`);
        break;
      default: ok(false, `${T}: unbekannte Art ${t.art}`);
    }
  }
}
ok(anzahl > 100, `genug Aufgaben geprüft (${anzahl})`);

// ---------- Rechtschreibung (nachsichtig, aber kein anderer Begriff) ----------
const W = (e, z, andere) => L.pruefeWort(e, z, { andere: andere || [] });
ok(W("Blüte", "die Blüte").ok && W("Blüte", "die Blüte").exakt, "Blüte exakt (ohne Artikel)");
ok(W("die Blüte", "die Blüte").exakt, "mit Artikel exakt");
ok(W("blüte", "die Blüte").ok && !W("blüte", "die Blüte").exakt, "klein: erkennbar, nicht exakt");
for (const [e, z] of [["Bluete", "Blüte"], ["Blühte", "Blüte"], ["Amfibien", "Amphibien"], ["Reptilin", "Reptilien"], ["Kaulquape", "Kaulquappe"], ["Kaulkwappe", "Kaulquappe"], ["Bestaubung", "Bestäubung"], ["Fruchtknotten", "Fruchtknoten"], ["Säugetire", "Säugetiere"], ["Wirbeltir", "Wirbeltier"], ["Kelchblat", "Kelchblatt"]])
  ok(W(e, z).ok, `«${e}» wird als «${z}» erkannt`);
for (const [e, z] of [["Fisch", "Frosch"], ["Narbe", "Nabel"], ["Griff", "Griffel"], ["Blatt", "Blüte"], ["wechselwarm", "gleichwarm"], ["Kelchblatt", "Kronblatt"], ["xyz", "Pollen"], ["Pol", "Pollen"]])
  ok(!W(e, z).ok, `«${e}» wird nicht als «${z}» angenommen`);
ok(!W("Kronblat", "Kelchblatt", ["Kronblatt"]).ok, "näher an einem anderen Begriff: abgelehnt");
ok(L.pruefeWort("Blüte", "Blüte", { streng: true }).ok && L.pruefeWort("die  Blüte ", "die Blüte", { streng: true }).ok, "streng: genau ist richtig");
ok(!L.pruefeWort("blüte", "Blüte", { streng: true }).ok && !L.pruefeWort("Bluete", "Blüte", { streng: true }).ok, "streng: klein oder ue ist falsch");
ok(W("Blütenstaub", "Pollen", []).ok === false && L.pruefeWort("Blütenstaub", "der Pollen", { auch: ["Blütenstaub"] }).exakt, "Alternative mit auch");
// Kein Begriff eines Fachs wird für einen anderen angenommen
for (const fach of FAECHER) {
  const b = L.alleBegriffe(fach);
  for (const z of b) for (const e of b) if (z !== e) ok(!W(e, z, b.filter((x) => x !== z)).ok, `${fach.id}: «${e}» gilt nicht als «${z}»`);
}
{
  const E = L.pruefeEnglisch;
  ok(E("dog", "dog").ok && E(" dog ", "dog").ok, "Englisch: genau richtig");
  ok(!E("Dog", "dog").ok && E("Dog", "dog").grossKlein, "Englisch: Großschreibung zählt (englische Nomen klein)");
  ok(E("bark", "to bark").ok && E("to bark", "to bark").ok && E("the dog", "dog").ok, "Englisch: to, a, the dürfen fehlen oder dabei sein");
  ok(!E("dgo", "dog").ok && E("dgo", "dog").fast, "Englisch: Buchstabendreher ist falsch, aber fast");
  ok(E("Good girl", "Good girl!").ok && E("leash", "lead", ["leash"]).ok, "Englisch: Satzzeichen egal, Alternativen zählen");
  ok(!E("cat", "dog").ok && !E("", "dog").ok, "Englisch: anderes Wort und leer falsch");
}
ok(L.parseZahl("1.000") === 1000 && L.parseZahl("3,5") === 3.5 && L.parseZahl("12 500") === 12500 && isNaN(L.parseZahl("zwölf")), "Zahlen lesen");

// ---------- Spielstand ----------
for (const roh of [null, undefined, "kaputt", 42, [], { muenzen: "abc" }, { fortschritt: "x" }, { tage: { "kein-datum": {} } }]) {
  const s = L.migrate(roh);
  ok(s.v === 1 && s.muenzen >= 0 && typeof s.fortschritt === "object" && s.einst.etappe >= 3, `migrate(${JSON.stringify(roh)}) liefert gültigen Stand`);
}
{
  const s = L.migrate({ name: "Kim", muenzen: -4, punkte: 12.7, besitz: ["krone", "krone", 5], traegt: ["krone", "brille"], tier: { art: "katze", name: "Mia" }, einst: { etappe: 99, ruhig: true, vorlesen: "ja" }, unbekannt: 1, fortschritt: { bio: { a: { box: 9, sterne: 2, n: 3 } } }, plan: { bio: { arbeit: "2026-12-01", start: "falsch" } } });
  ok(s.name === "Kim" && s.muenzen === 0 && s.punkte === 12, "Zahlen werden bereinigt");
  ok(s.besitz.length === 1 && s.traegt.join() === "krone", "Besitz ohne Doppelte, getragen nur, was man hat");
  ok(s.einst.etappe === 12 && s.einst.ruhig === true && s.einst.vorlesen === false, "Einstellungen begrenzt");
  ok(!("unbekannt" in s), "Unbekannte Felder fallen weg");
  ok(s.fortschritt.bio.a.box === 5 && s.fortschritt.bio.a.sterne === 2, "Fortschritt begrenzt und erhalten");
  ok(s.plan.bio.arbeit === "2026-12-01" && s.plan.bio.start === null, "Plan-Daten geprüft");
  const zweimal = L.migrate(JSON.parse(JSON.stringify(s)));
  ok(JSON.stringify(zweimal) === JSON.stringify(s), "migrate ist stabil (zweimal gleich)");
}
{
  const s = L.defaults();
  L.record(s, "f", "x", false, "2026-11-12");
  ok(s.fehler.f.includes("x"), "Fehler kommt in die Fehlerkiste");
  L.record(s, "f", "x", true, "2026-11-12");
  ok(s.fehler.f.includes("x"), "einmal richtig: bleibt in der Kiste");
  L.record(s, "f", "x", true, "2026-11-13");
  ok(!s.fehler.f.includes("x"), "zweimal hintereinander richtig: raus aus der Kiste");
  for (let i = 0; i < 6; i++) L.record(s, "f", "y", true, "2026-11-13");
  ok(s.fortschritt.f.y.box === 2, "an einem Tag höchstens Box 2, auch nach sechs richtigen Antworten");
  for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) L.record(s, "f", "y", true, L.plusTage("2026-11-13", i + 1));
  ok(s.fortschritt.f.y.box === 5, "an anderen Tagen geht es je eine Box weiter");
  const st = s.fortschritt.f.y.sterne;
  L.record(s, "f", "y", false, "2026-11-17"); L.record(s, "f", "y", false, "2026-11-17");
  ok(st === 3 && s.fortschritt.f.y.sterne === 3, "Sterne gehen nicht verloren");
  // Tipp geholt: kein Fehler, aber auch kein Fortschritt
  L.record(s, "f", "z", true, "2026-11-13"); L.record(s, "f", "z", true, "2026-11-13", { tipp: true });
  ok(s.fortschritt.f.z.box === 1 && !s.fehler.f.includes("z") && s.fortschritt.f.z.reihe === 0, "mit Tipp gelöst: Box bleibt, keine Fehlerkiste");
  // Wiederholung gleich nach der Lösung zählt nicht als gekonnt
  L.record(s, "f", "w", false, "2026-11-13"); L.record(s, "f", "w", true, "2026-11-13", { nochmal: true });
  ok(s.fortschritt.f.w.box === 0 && s.fortschritt.f.w.reihe === 0 && s.fehler.f.includes("w"), "direkt nach der Lösung richtig: zählt noch nicht");
  // Geraten: morgen wieder dran, Sterne bleiben
  for (let i = 0; i < 4; i++) L.record(s, "f", "g", true, L.plusTage("2026-11-10", i));
  const gs = s.fortschritt.f.g.sterne; L.geraten(s, "f", "g");
  ok(s.fortschritt.f.g.box === 1 && s.fortschritt.f.g.sterne === gs && !L.geraten(s, "f", "unbekannt"), "geraten: zurück auf Box 1, Sterne bleiben");
  // Fälligkeit nach Abstand
  const p = (box, last) => ({ box, last, n: 1 });
  ok(L.faellig(p(1, "2026-11-13"), "2026-11-14") && !L.faellig(p(2, "2026-11-13"), "2026-11-14") && !L.faellig(p(4, "2026-11-13"), "2026-11-21") && L.faellig(p(4, "2026-11-13"), "2026-11-22"), "je sicherer, desto später wieder dran");
  ok(!L.faellig({ box: 0, last: null, n: 0 }, "2026-11-13") && L.faellig(p(5, "2027-01-01"), "2026-11-13") && L.faellig(p(3, null), "2026-11-13"), "nie Geübtes ist nicht fällig, unklares Datum schon");
}
{
  const s = L.defaults(); s.muenzen = 4;
  ok(!L.kaufe(s, "kuchen").ok && s.muenzen === 4, "zu wenig Münzen: nichts passiert");
  ok(L.kaufe(s, "apfel").ok && s.muenzen === 1 && s.gefuettert === 1, "Snack kaufen und füttern");
  s.muenzen = 100;
  ok(L.kaufe(s, "brille").ok && s.traegt.includes("brille") && L.kaufe(s, "brille").grund === "schon", "Zubehör nur einmal");
  ok(L.stufe(0) === 0 && L.stufe(300) === 1 && L.stufe(2499) === 2 && L.stufe(9999) === 3, "Wachstums-Stufen");
}

// ---------- Laden für den Hund, Hundefreunde ----------
{
  const zub = L.SHOP.zubehoer, zim = L.SHOP.hund.zimmer;
  ok(zub.length === 18 && zim.length === 20, `doppelt so viel im Laden (${zub.length} Outfit-Teile, ${zim.length} Zimmer-Sachen)`);
  ok(new Set(zub.map((d) => d.id)).size === zub.length && new Set(zim.map((d) => d.id)).size === zim.length, "jede Sache nur einmal im Laden");
  ok(zub.every((d) => d.platz) && zub.every((d) => d.preis >= 20) && zim.every((d) => d.preis >= 15), "jedes Outfit-Teil hat eine Körperstelle, nichts ist geschenkt (seit Version 15 günstiger)");
  const summe = zub.concat(zim).reduce((a, d) => a + d.preis, 0) + L.FREUNDE.reduce((a, f) => a + f.preis, 0);
  ok(summe > 5000, `alles zusammen kostet genug (${summe} Münzen), das reicht für viele Wochen`);
  ok(L.SHOP.zubehoer.every((d) => d.preis >= 10 && d.preis <= 300) && L.SHOP.hund.zimmer.every((d) => d.preis >= 10 && d.preis <= 300), "Kleidung und Zimmersachen kosten zwischen 10 und 300 Münzen (seit Version 15 günstiger)");
  const fsum = L.FREUNDE.reduce((a, f) => a + f.preis, 0);
  ok(fsum <= 2000 && L.FREUNDE.every((f, i) => f.preis >= 50 && (i === 0 || f.preis > L.FREUNDE[i - 1].preis)), `Hundefreunde günstiger, aber nicht geschenkt (${fsum} Münzen für alle zwölf)`);
  ok(L.FREUNDE.length === 12 && L.FREUNDE.every((f) => f.name && f.rasse && f.fakt && f.trick && f.motto), "zwölf Hundefreunde mit Steckbrief");
  const s = L.defaults(); s.tier = { art: "hund", name: "X" }; s.muenzen = 5000;
  ok(L.kaufe(s, "krone").grund === "bedingung" && s.muenzen === 5000, "Krone erst ab Level 8, auch mit genug Münzen");
  s.punkte = L.levelStart(8);
  ok(L.kaufe(s, "krone").ok, "ab Level 8 gibt es die Krone");
  ok(L.kaufe(s, "partyhut").ok && s.traegt.includes("partyhut") && !s.traegt.includes("krone"), "eine Sache pro Körperstelle: der Partyhut ersetzt die Krone");
  ok(L.kaufe(s, "pulli").ok && L.kaufe(s, "hoodie").ok && s.traegt.includes("hoodie") && !s.traegt.includes("pulli") && s.traegt.includes("partyhut"), "Hoodie ersetzt den Pulli, der Hut bleibt");
  ok(L.kaufe(s, "fotowand").grund === "bedingung", "Fotowand erst mit drei Hundefreunden");
  // Einladen
  const g = L.defaults(); g.muenzen = 40;
  ok(!L.einladen(g, "lotte", "2026-11-27").ok && !g.freunde.lotte, "zu wenig Münzen: niemand kommt");
  g.muenzen = 500;
  ok(!L.einladen(g, "berta", "2026-11-27").ok, "Berner Sennenhund erst ab Level 10");
  ok(L.einladen(g, "lotte", "2026-11-27").ok && g.muenzen === 450 && g.besuch === "lotte", "Dackel eingeladen, kommt sofort zu Besuch");
  ok(!L.einladen(g, "lotte", "2026-11-27").ok && g.muenzen === 450, "niemand doppelt einladen");
  // Freundschaft wächst einmal pro Tag mit geschaffter Mission
  const r1 = L.freundschaftsTag(g, "2026-11-27"), r2 = L.freundschaftsTag(g, "2026-11-27");
  ok(r1 && r1.herzen === 1 && r2 === null, "ein Herz pro Tag, nicht mehr");
  for (const d of ["2026-11-28", "2026-11-29", "2026-11-30"]) L.freundschaftsTag(g, d);
  const m = g.muenzen, r5 = L.freundschaftsTag(g, "2026-12-01");
  ok(r5.herzen === 5 && r5.geschenk === L.LOHN.freundGeschenk && g.muenzen === m + L.LOHN.freundGeschenk, "bei fünf Herzen beste Freunde und ein Geschenk");
  ok(L.freundschaftsTag(g, "2026-12-02") === null, "mehr als fünf Herzen gibt es nicht");
  ok(L.bedingung(g, { art: "serie", wert: 5 }).soll === 5 && L.bedingung(g, { art: "freunde", wert: 3 }).ist === 1, "Bedingungen zählen richtig");
  // alter Stand ohne Freunde, kaputte Daten
  const alt = L.migrate({ v: 2, muenzen: 10, tier: { art: "hund", name: "X" } });
  ok(alt.freunde && typeof alt.freunde === "object" && alt.besuch === "" && alt.spiele.kart.best === 0 && alt.spiele.kart.siege === 0, "alter Stand bekommt Freunde und Kart");
  const kaputt = L.migrate({ v: 7, freunde: { lotte: { herzen: 99 }, quatsch: 5 }, besuch: "niemand" });
  ok(kaputt.besuch === "" && (!kaputt.freunde.lotte || kaputt.freunde.lotte.herzen <= 5) && !kaputt.freunde.quatsch, "kaputte Freunde-Daten werden repariert");
  // Kart-Siege
  const k = L.defaults(); L.spielEnde(k, "kart", 1500, 1); L.spielEnde(k, "kart", 900, 3);
  ok(k.spiele.kart.siege === 1 && k.spiele.kart.best === 1500, "Kart: Siege und Rekord");
}

// ---------- Level, Tokens, Spielhalle ----------
{
  ok([0, 99, 100, 299, 300, 599, 600, 1000].map(L.level).join() === "1,1,2,2,3,3,4,5", "Level aus XP: 100, 300, 600, 1000 …");
  for (let n = 1; n < 30; n++) ok(L.level(L.levelStart(n)) === n && L.level(L.levelStart(n + 1) - 1) === n, `Level ${n} beginnt genau bei ${L.levelStart(n)} XP`);
  ok(L.rang(1) === "Rookie" && L.rang(3) === "Explorer" && L.rang(9) === "Pro" && L.rang(20) === "Legend", "Ränge");
  ok(L.tokenNoetig(6) === 5 && L.tokenNoetig(8) === 7 && L.tokenNoetig(4) === 4, "Token: 80 % auf Anhieb (5 von 6)");
  ok(L.LOHN.richtig === 2 && L.LOHN.spaeter === 1, "seit Version 17: 2 Münzen auf Anhieb, 1 nach einem Fehler");
  const s = L.defaults(); const H = "2026-11-17";
  ok(!L.spielStart(s, "run", H).ok && L.spielStart(s, "run", H).grund === "tokens", "ohne Token kein Spiel");
  s.tokens = 9; s.einst.spieleProTag = 2;
  ok(L.spielStart(s, "run", H).ok && L.spielStart(s, "bloecke", H).ok && s.tokens === 7, "Spiel kostet einen Token");
  ok(L.spielStart(s, "run", H).grund === "limit" && s.tokens === 7, "Tageslimit: kein drittes Spiel, kein Token weg");
  ok(L.spielEnde(s, "run", 120).rekord && !L.spielEnde(s, "run", 80).rekord && s.spiele.run.best === 120, "Rekord wird gemerkt");
  const m = L.migrate({ tokens: -3, spiele: { run: { best: "x" } }, theme: "gibtsnicht", einst: { spieleProTag: 99 } });
  ok(m.tokens === 0 && m.spiele.run.best === 0 && m.spiele.sprung.best === 0 && m.theme === "nacht" && m.einst.spieleProTag === 20, "Spielhalle-Daten werden bereinigt");
  // Stand aus Version 5: Blöcke-Rekord bleibt erhalten, Sky Jump kommt dazu
  const alt = L.migrate({ spiele: { run: { best: 50, runden: 3 }, bloecke: { best: 900, runden: 4 } } });
  ok(alt.spiele.bloecke.best === 900 && alt.spiele.run.best === 50 && alt.spiele.sprung.runden === 0, "alter Stand: Rekorde bleiben, neues Spiel startet bei 0");
  ok(L.spielStart(Object.assign(L.defaults(), { tokens: 1 }), "sprung", H).ok, "Sky Jump kostet wie Run einen Token");
  // Freispiel aus Zusatzaufgaben: geht auch ohne Token und über das Tageslimit hinaus, aber nicht bei ausgeschalteter Spielhalle
  const fs = Object.assign(L.defaults(), { tokens: 0, freispiele: 2 }); fs.einst.spieleProTag = 1; fs.tage[H] = { sek: 0, aufgaben: 0, richtig: 0, etappen: 0, mission: false, spiele: 1 };
  ok(L.spielStart(fs, "tauchen", H).frei && L.spielStart(fs, "run", H).frei && fs.freispiele === 0 && fs.tage[H].spiele === 1 && fs.spiele.tauchen.runden === 1, "Freispiele: ohne Token, ohne Tageslimit");
  ok(L.spielStart(fs, "run", H).grund === "tokens", "danach wieder Token nötig");
  const aus = Object.assign(L.defaults(), { freispiele: 3 }); aus.einst.spieleProTag = 0;
  ok(L.spielStart(aus, "run", H).grund === "aus" && aus.freispiele === 3, "Spielhalle aus: auch kein Freispiel");
  const mt = L.migrate({ freispiele: 50, spiele: { tauchen: { best: 300, runden: 2, entdeckt: ["clownfisch", "clownfisch", "<b>", 5, "oktopus"] } } });
  ok(mt.freispiele === 20 && mt.spiele.tauchen.best === 300 && mt.spiele.tauchen.entdeckt.join() === "clownfisch,oktopus", "Tauchen und Freispiele werden bereinigt");
  ok(L.migrate({}).spiele.tauchen.entdeckt.length === 0 && L.migrate({}).freispiele === 0, "alter Stand ohne Tauchen startet leer");
  // Erklärungen: XP einmal je Thema
  const e = L.defaults();
  ok(L.erklaerungGeschafft(e, "mathe/combo", H) && e.punkte === L.LOHN.punkteErklaerung && !L.erklaerungGeschafft(e, "mathe/combo", H) && e.punkte === L.LOHN.punkteErklaerung, "Erklärung: XP nur beim ersten Mal");
  ok(L.migrate(JSON.parse(JSON.stringify(e))).gesehen["mathe/combo"] === H && Object.keys(L.migrate({ gesehen: { x: "kaputt" } }).gesehen).length === 0, "Erklärungen bleiben gespeichert, kaputte Daten fallen weg");
  ok(L.THEMES.every((t) => t.id && t.name && t.ab >= 1) && L.THEMES.filter((t) => t.ab === 1).length >= 2, "Themes mit Freischalt-Level");
}

// ---------- Etappen und Probe ----------
for (const fach of FAECHER) {
  const s = L.defaults();
  const th = fach.themen[0].id;
  const e = L.buildEtappe(fach, s, { n: 6, seed: 5, art: "neu", themen: [th] });
  ok(e.length === Math.min(6, L.fachTeile(fach).length), `${fach.id}: Etappe hat 6 Aufgaben`);
  ok(new Set(e.map((x) => x.teil)).size === e.length, `${fach.id}: keine doppelten Lernteile`);
  ok(e.every((x) => L.makeTask(fach, x.teil, x.modus, x.seed)), `${fach.id}: alle Aufgaben der Etappe entstehen`);
  ok(e.every((x) => L.teilById(fach, x.teil).thema === th), `${fach.id}: neue Etappe bleibt im Thema`);
  ok(JSON.stringify(e) === JSON.stringify(L.buildEtappe(fach, s, { n: 6, seed: 5, art: "neu", themen: [th] })), `${fach.id}: Etappe reproduzierbar`);
  L.record(s, fach.id, e[0].teil, false, "2026-11-12");
  const k = L.buildEtappe(fach, s, { n: 6, seed: 9, art: "kiste" });
  ok(k.length === 1 && k[0].teil === e[0].teil, `${fach.id}: Kiste-Etappe nimmt nur die Fehlerkiste`);
  const f = L.buildEtappe(fach, s, { n: 6, seed: 9, art: "fehler" });
  ok(f.length === 6 && f.some((x) => x.teil === e[0].teil), `${fach.id}: Fehler-Etappe beginnt mit der Kiste und füllt auf`);
  const w = L.buildEtappe(fach, s, { n: 6, seed: 9, art: "wdh" });
  ok(w.some((x) => x.teil === e[0].teil), `${fach.id}: Wiederholung enthält den Fehler`);
  const p = L.buildProbe(fach, s, { n: 12, seed: 3 });
  ok(p.length === Math.min(12, L.fachTeile(fach).length) || p.length === 12, `${fach.id}: Probe hat 12 Aufgaben`);
  ok(L.planThemen(fach).every((t) => p.some((x) => L.teilById(fach, x.teil).thema === t.id)), `${fach.id}: Probe deckt alle Themen ab (ohne Bonus)`);
  ok(p.every((x) => !fach.themen.find((t) => t.id === L.teilById(fach, x.teil).thema).bonus) || L.planThemen(fach).some((t) => t.bonus), `${fach.id}: Probe ohne Bonus-Themen`);
  ok(p.every((x) => L.makeTask(fach, x.teil, x.modus, x.seed)), `${fach.id}: Probe-Aufgaben entstehen`);
  ok(p.every((x) => L.teilById(fach, x.teil).karte.typ !== "teilen" || x.modus === "teilen-ergebnis"), `${fach.id}: in der Probe wird auf Papier geteilt`);
  // Festigen: erst das Neue von heute, nicht schon wieder Neues
  {
    const s2 = L.defaults(), H2 = "2026-11-13";
    const neu = L.buildEtappe(fach, s2, { n: 6, seed: 5, art: "neu", themen: [th], heute: H2 });
    neu.forEach((x, i) => L.record(s2, fach.id, x.teil, i !== 2, H2));
    const fe = L.buildEtappe(fach, s2, { n: 6, seed: 6, art: "festigen", themen: [th], heute: H2 });
    ok(fe.length === neu.length && fe.every((x) => neu.some((y) => y.teil === x.teil)), `${fach.id}: Festigen übt das Neue von heute`);
    // Aufwärmen: Überfälliges vor dem, was noch Zeit hat
    const a = neu[0].teil, spaeter = L.plusTage(H2, 9), s3 = L.defaults();
    L.fachTeile(fach).slice(0, 10).forEach((x) => { for (let i = 0; i < 5; i++) L.record(s3, fach.id, x.id, true, L.plusTage(H2, i)); });
    const alt = L.fachTeile(fach)[11] || L.fachTeile(fach)[0]; L.record(s3, fach.id, alt.id, true, H2);
    const w2 = L.buildEtappe(fach, s3, { n: 6, seed: 7, art: "wdh", heute: spaeter });
    ok(a && w2.some((x) => x.teil === alt.id), `${fach.id}: Aufwärmen nimmt zuerst, was fällig ist`);
  }
  // Verwechslung: Der Hinweis nennt nie die Lösung und nur, was wirklich in den Inhalten steht
  {
    let mit = 0;
    for (const x of L.fachTeile(fach)) for (const m of L.modi(x.karte)) {
      const t = L.makeTask(fach, x.id, m, 3); if (!t) continue;
      const falsche = t.art === "wahl" ? t.optionen.filter((o) => o !== t.loesung) : t.art === "tippen" ? (x.karte.marken || x.karte.gebiete).map((g) => g.nr).filter((n) => n !== t.loesung) : t.art === "zahl" ? [t.loesung + 1] : [];
      for (const o of falsche) { const v = L.verwechslung(fach, t, o); if (v) { mit++; ok(!/undefined|NaN|object/.test(v), `${t.id}: Verwechslung «${v}»`); } }
      if (t.art === "wahl") ok(L.verwechslung(fach, t, t.loesung) === "", `${t.id}: zur Lösung kein Verwechslungs-Hinweis`);
    }
    if (["bio", "englisch", "erdkunde", "merkliste"].includes(fach.id)) ok(mit > 20, `${fach.id}: Verwechslungen werden erklärt (${mit})`);
  }
  for (let i = 0; i < 6; i++) for (const x of L.fachTeile(fach)) L.record(s, fach.id, x.id, true, L.plusTage("2026-11-13", i));
  ok(L.bereitschaft(s, fach) === 100, `${fach.id}: alles sicher = 100 %`);
}

// ---------- Plan ----------
{
  const th = ["a", "b", "c"];
  const p = L.planListe("2026-11-12", "2026-11-26", th);
  ok(p.length === 15 && p[0].datum === "2026-11-12" && p[14].datum === "2026-11-26", "Plan: ein Eintrag pro Tag");
  ok(p[14].art === "mut" && p[13].art === "wiederholen" && p[12].art === "probe", "Plan: Probe, Wiederholen, Mut-Tag am Ende");
  ok(th.every((t) => p.some((e) => e.art === "lernen" && e.themen.includes(t))), "Plan: jedes Thema hat Lerntage");
  const reihenfolge = p.filter((e) => e.art === "lernen").map((e) => th.indexOf(e.themen[0]));
  ok(reihenfolge.every((x, i) => i === 0 || x >= reihenfolge[i - 1]), "Plan: Themen in Reihenfolge");
  ok(p.some((e) => e.art === "mix"), "Plan: gemischte Tage vor der Probe");
  const kurz = L.planListe("2026-11-12", "2026-11-15", ["a", "b", "c", "d"]);
  ok(kurz.length === 4 && ["a", "b", "c", "d"].every((t) => kurz.some((e) => e.art === "lernen" && e.themen.includes(t))), "kurzer Plan: alle Themen trotzdem dran");
  ok(L.planListe("2026-11-12", "2026-11-12", th).map((e) => e.art).join() === "mut", "Arbeit heute: nur Mut-Tag");
  ok(L.planTag(null, "2026-11-20", th, "2026-11-25").art === "frei", "nach der Arbeit: frei");
  ok(L.planTag(null, null, th, "2026-11-25").art === "mix", "ohne Datum: gemischt");
  ok(L.planTag("2026-11-30", "2026-12-05", th, "2026-11-20").art === "lernen", "Start in der Zukunft: ab heute planen");
  for (const tag of p) ok(L.etappenFuer(tag).length >= 1, `Etappen für ${tag.art}`);
  ok(L.tageBis("2026-03-28", "2026-03-30") === 2 && L.plusTage("2026-10-24", 2) === "2026-10-26", "Datum über Zeitumstellung");
}

// ---------- Finn im Leuchtpilzwald ----------
{
  const alt = L.migrate({ v: 2, tokens: 2, spiele: { run: { best: 50, runden: 3 } } });
  ok(alt.spiele.finn && alt.spiele.finn.stufe === 0 && alt.spiele.finn.best === 0 && alt.spiele.run.best === 50, "alter Stand ohne Finn läuft weiter, Finn startet bei Level 1");
  const kaputt = L.migrate({ spiele: { finn: { best: "x", runden: -3, stufe: 999 } } });
  ok(kaputt.spiele.finn.stufe === L.FINN_LEVEL - 1 && kaputt.spiele.finn.runden === 0 && kaputt.spiele.finn.best === 0, "kaputte Finn-Werte werden repariert");
  const s = L.defaults(); s.tokens = 1;
  ok(L.spielStart(s, "finn", "2026-12-12").ok && s.tokens === 0 && s.spiele.finn.runden === 1, "ein Finn-Level kostet einen Token");
  ok(L.finnGeschafft(s, 0) && s.spiele.finn.stufe === 1, "Level 1 geschafft: Level 2 ist frei");
  ok(!L.finnGeschafft(s, 0) && s.spiele.finn.stufe === 1, "ein altes Level noch mal schaffen ändert nichts");
  L.finnGeschafft(s, L.FINN_LEVEL - 1);
  ok(s.spiele.finn.stufe === L.FINN_LEVEL - 1, "nach dem letzten Level bleibt es beim letzten Level");
  const wieder = L.migrate(JSON.parse(JSON.stringify(s)));
  ok(wieder.spiele.finn.stufe === L.FINN_LEVEL - 1, "Finn-Fortschritt übersteht Speichern und Laden");
}

// ---------- Räume: Wohnzimmer, Spielzimmer, Schlafzimmer ----------
{
  const alt = L.migrate({ v: 3, besitz: ["korb", "ball", "halsband"], traegt: ["halsband"] });
  ok(alt.raum === "wohn" && Object.keys(alt.aufgestellt).length === 0 && L.imRaum(alt).includes("korb") && L.imRaum(alt).includes("ball"), "alter Stand: alles steht wie bisher im Wohnzimmer");
  ok(L.stelle(alt, "korb", "") && !L.imRaum(alt).includes("korb") && alt.besitz.includes("korb"), "Korb wegräumen: bleibt gekauft, steht aber nicht mehr im Raum");
  ok(L.wechsleRaum(alt, 1) === "spiel" && L.imRaum(alt).length === 0, "Hund geht ins Spielzimmer: dort steht noch nichts");
  ok(L.stelle(alt, "korb", alt.raum) && L.imRaum(alt).includes("korb") && L.raumVon(alt, "korb") === "spiel", "Korb im Spielzimmer aufstellen");
  ok(L.wechsleRaum(alt, 1) === "schlaf" && L.wechsleRaum(alt, 1) === "wohn" && L.wechsleRaum(alt, -1) === "schlaf", "Räume wechseln im Kreis, in beide Richtungen");
  ok(!L.stelle(alt, "sofa", "wohn") && !L.stelle(alt, "korb", "keller"), "nur Gekauftes und nur echte Räume");
  const wieder = L.migrate(JSON.parse(JSON.stringify(alt)));
  ok(wieder.raum === "schlaf" && wieder.aufgestellt.korb === "spiel" && L.imRaum(wieder).length === 0, "Räume und Plätze überstehen Speichern und Laden");
  const kaputt = L.migrate({ raum: "dach", aufgestellt: { korb: "keller", ball: "", napf: "spiel" } });
  ok(kaputt.raum === "wohn" && !("korb" in kaputt.aufgestellt) && kaputt.aufgestellt.ball === "" && kaputt.aufgestellt.napf === "spiel", "kaputte Raumangaben werden repariert");
  const k = L.defaults(); k.muenzen = 999; k.raum = "schlaf";
  ok(L.kaufe(k, "korb").ok && L.raumVon(k, "korb") === "schlaf", "Gekauftes erscheint in dem Raum, in dem der Hund gerade ist");
}

// ---------- Klausur-Camp ----------
// Jedes Camp-Fach: Fähigkeiten, Prüfungsaufgaben und Punkte passen zusammen
for (const f of FAECHER.filter((x) => x.camp)) {
  const T = L.planThemen(f), ids = T.flatMap((t) => (t.kann || []).map((k) => k.id));
  ok(T.length >= 6 && T.every((t) => t.erklaerung && t.kann && t.pruefung && t.warum) && f.packliste.length >= 3 && f.tipps.length >= 3, `${f.id}: jede Station mit Erklärung, Können und Prüfung`);
  ok(new Set(ids).size === ids.length, `${f.id}: Fähigkeiten eindeutig`);
  for (const th of T) {
    for (const k of th.karten) if (k.typ !== "auftrag") ok(th.kann.some((x) => x.id === k.kann), `${f.id}/${k.id}: gehört zu einer Fähigkeit des Themas`);
    for (const k of th.kann) ok(th.karten.filter((x) => x.kann === k.id).length >= 2, `${f.id}/${k.id}: mindestens zwei Aufgaben zu «${k.text}»`);
    for (const x of th.pruefung) { const t = L.teilById(f, x.k); ok(t && t.thema === th.id && L.modi(t.karte).includes(x.m) && x.p >= 1, `${f.id}/${th.id}: Prüfungsaufgabe ${x.k}/${x.m} gibt es`); }
    ok(th.pruefung.filter((x) => x.a).length >= 2 && th.pruefung.reduce((a, x) => a + x.p, 0) >= 8 && th.pruefung.some((x) => ["papier", "erklaere", "skizze", "grad-bauen"].includes(x.m)), `${f.id}/${th.id}: Prüfung mit Schreiben oder Zeichnen`);
  }
  const ka = L.buildPruefung(f, { seed: 5 }), summe = ka.reduce((a, x) => a + x.max, 0);
  ok(ka.every((x) => L.makeTask(f, x.teil, x.modus, x.seed)) && T.every((t) => ka.some((x) => L.teilById(f, x.teil).thema === t.id)) && summe >= 30 && summe <= 70, `${f.id}: Klassenarbeit deckt alle Themen ab (${ka.length} Aufgaben, ${summe} Punkte)`);
}
{
  const f = FAECHER.find((x) => x.id === "figuren"), H = "2026-12-16", A = "2026-12-18";
  ok(f && f.themen.length === 6 && f.themen.every((t) => t.erklaerung && t.kann && t.pruefung), "Camp-Fach mit sechs Themen, Erklärung, Können und Prüfung");
  const kannIds = f.themen.flatMap((t) => t.kann.map((k) => k.id));
  for (const th of f.themen) {
    for (const k of th.karten) if (k.typ !== "auftrag") ok(th.kann.some((x) => x.id === k.kann), `${k.id}: gehört zu einer Fähigkeit des Themas`);
    for (const k of th.kann) ok(th.karten.filter((x) => x.kann === k.id).length >= 2, `${k.id}: mindestens zwei Aufgaben zu «${k.text}»`);
    for (const x of th.pruefung) { const t = L.teilById(f, x.k); ok(t && t.thema === th.id && L.modi(t.karte).includes(x.m) && x.p >= 1, `${th.id}: Prüfungsaufgabe ${x.k}/${x.m} gibt es`); }
    ok(th.pruefung.filter((x) => x.a).length >= 2 && th.pruefung.some((x) => x.m === "papier"), `${th.id}: kommt in der Klassenarbeit vor, mit Zeichnen auf Papier`);
  }
  ok(new Set(kannIds).size === kannIds.length, "Fähigkeiten eindeutig");
  const ka = L.buildPruefung(f, { seed: 5 }), ch = L.buildPruefung(f, { seed: 5, thema: "kreise" });
  ok(f.themen.every((t) => ka.some((x) => L.teilById(f, x.teil).thema === t.id)) && ka.every((x) => L.makeTask(f, x.teil, x.modus, x.seed)) && ka.reduce((a, x) => a + x.max, 0) >= 30, "Klassenarbeit deckt alle Themen ab");
  ok(ch.length >= 4 && ch.every((x) => L.teilById(f, x.teil).thema === "kreise"), "Prüfungs-Check bleibt im Thema");
  ok(L.pruefPunkte({ ok: true }, 3) === 3 && L.pruefPunkte({ fast: true }, 3) === 1 && L.pruefPunkte({ richtig: [true, true, false] }, 3) === 2 && L.pruefPunkte({ ok: false }, 3) === 0, "Teilpunkte");
  ok(L.bonusFaktor(f, A, H) === 2 && L.bonusFaktor(f, A, A) === 2 && L.bonusFaktor(f, A, "2026-12-19") === 1 && L.bonusFaktor(f, A, "2026-11-27") === 2 && L.bonusFaktor(f, A, "2026-11-26") === 1 && L.bonusFaktor(FAECHER.find((x) => !x.camp), A, H) === 1 && L.bonusFaktor(f, null, H) === 1, "Klausur-Bonus nur im Camp-Fach und nur vor der Arbeit");
  // Plan: Mittwoch Stationen 1 bis 3, Donnerstag 4 bis 6, Freitag Mutmacher
  const ids = f.themen.map((t) => t.id), p1 = L.planTag(H, A, ids, H, true), p2 = L.planTag(H, A, ids, "2026-12-17", true), p3 = L.planTag(H, A, ids, A, true);
  ok(p1.art === "camp" && p1.themen.join() === ids.slice(0, 3).join() && p2.themen.join() === ids.slice(3).join() && p3.art === "mut", "Plan im Camp");
  ok(L.etappenFuer(p1).length === 3 && L.etappenFuer(p2).every((e, i) => e.themen[0] === ids[3 + i]), "Mission im Camp: drei Trainings");
  // Mehr als sechs Stationen: höchstens drei Etappen am Tag, jedes Thema kommt genau einmal vor
  for (const n of [6, 7, 8]) { const T = "abcdefgh".slice(0, n).split(""), tage = [2, 1].map((x) => L.etappenFuer(L.planTag(H, "2026-12-30", T, L.plusTage("2026-12-30", -x), true))); ok(tage.every((e) => e.length === 3) && tage.flat().flatMap((e) => e.themen).join("") === T.join(""), `Camp mit ${n} Stationen: drei Etappen, alles einmal`); }
  // Zwei Arbeiten in einer Woche: jeden Tag beide Fächer, alle Themen kommen rechtzeitig dran
  {
    const E = FAECHER.find((x) => x.id === "erdkunde"), B = FAECHER.find((x) => x.id === "bio"), t0 = "2026-12-24", dran = { erdkunde: new Set(), bio: new Set() };
    ok(E.arbeit.datum === "2027-01-12" && B.arbeit.datum === "2027-01-14", "Termine der beiden Arbeiten");
    for (let i = 0; i <= 21; i++) {
      const h = L.plusTage(t0, i), tag = (x) => ({ fach: x.id, tag: L.planTag(t0, x.arbeit.datum, L.planThemen(x).map((q) => q.id), h, true), d: L.tageBis(h, x.arbeit.datum) }), a = tag(E), b = tag(B);
      const e = a.d >= 0 ? L.etappenZwei(a, b, i % 2 === 0) || L.etappenFuer(a.tag).map((x) => Object.assign({ fach: "erdkunde" }, x)) : L.etappenFuer(b.tag).map((x) => Object.assign({ fach: "bio" }, x));
      ok(e.length >= 1 && e.length <= 4 && e.every((x) => x.fach && x.titel && x.art), `${h}: ${e.length} Etappen`);
      if (a.d > 2) ok(e.length === 3 && e[1].fach === "erdkunde" && e[2].fach === "bio", `${h}: beide Fächer`);
      if (a.d === 1 || a.d === 2) ok(e.every((x) => x.fach === "erdkunde"), `${h}: kurz vor der Erdkunde-Arbeit nur Erdkunde`);
      if (a.d === 0) ok(e[0].art === "leicht" && e[0].fach === "erdkunde" && e.slice(1).every((x) => x.fach === "bio"), `${h}: erst Mutmacher, dann Bio`);
      if (a.d > 2) for (const x of e) (x.themen || []).forEach((id) => dran[x.fach].add(id));
    }
    ok([E, B].every((x) => L.planThemen(x).every((q) => dran[x.id].has(q.id))), "alle Themen beider Fächer kommen schon vor den letzten Tagen dran");
    ok(L.etappenZwei({ fach: "a", tag: { art: "mix", themen: [] }, d: 5 }, { fach: "b", tag: { art: "mix", themen: [] }, d: 20 }, true) === null, "weit auseinander: eine Arbeit nach der anderen");
  }
  const s = L.defaults(); s.tier = { art: "hund", name: "X" };
  ok(L.campStarten(s, f.id, H) && s.muenzen === L.LOHN.campStart && s.tokens === L.LOHN.campStartTokens && !L.campStarten(s, f.id, H) && s.muenzen === L.LOHN.campStart, "Startgeschenk nur einmal");
  ok(JSON.stringify(L.campSchritt(s, f)) === JSON.stringify({ art: "erklaerung", thema: ids[0] }), "nächster Schritt: Erklärung");
  s.gesehen[f.id + "/" + ids[0]] = H; ok(L.campSchritt(s, f).art === "training", "dann Training");
  L.campTraining(s, f.id, ids[0], H); ok(L.campSchritt(s, f).art === "check", "dann Prüfungs-Check");
  let m = s.muenzen, tk = s.tokens;
  let r = L.campCheck(s, f.id, ids[0], 40, 2); ok(!r.geschafft && s.muenzen === m + 10 && s.tokens === tk && L.campSchritt(s, f).art === "check", "unter 60 %: Bronze, Station bleibt offen");
  r = L.campCheck(s, f.id, ids[0], 70, 2); ok(r.geschafft && r.medaille === "silber" && s.muenzen === m + 24 && s.tokens === tk + 1 && L.campSchritt(s, f).thema === ids[1], "ab 60 %: Silber, nur der Unterschied in Münzen, ein Token");
  r = L.campCheck(s, f.id, ids[0], 90, 2); ok(r.medaille === "gold" && s.muenzen === m + 40, "Gold");
  r = L.campCheck(s, f.id, ids[0], 50, 2); ok(r.muenzen === 0 && L.campStand(s, f.id).medaillen[ids[0]] === 90, "eine Medaille geht nie verloren");
  ok(L.campTruhe(s, f, H) === null && L.kaufe(Object.assign(L.defaults(), { muenzen: 999 }), "doktorhut").grund === "bedingung", "Truhe und Doktorhut erst nach allen Stationen");
  for (const id of ids.slice(1)) L.campCheck(s, f.id, id, 85, 2);
  ok(L.campFertig(s, f) === 6 && L.campSchritt(s, f).art === "truhe", "alle Stationen: die Truhe wartet");
  m = s.muenzen; r = L.campTruhe(s, f, H); ok(r.hut && s.muenzen === m + 100 && s.traegt.includes("doktorhut") && L.campTruhe(s, f, H) === null, "Truhe: Münzen und Doktorhut, nur einmal");
  ok(L.campSchritt(s, f).art === "probe", "danach die Probe-Klassenarbeit");
  s.proben[f.id] = [{ datum: H, prozent: 70, themen: { geraden: 90, kreise: 40, vierecke: 60 }, punkte: 30, max: 43 }]; ok(JSON.stringify(L.campSchritt(s, f)) === JSON.stringify({ art: "ueben", thema: "kreise" }), "nach der Probe: das schwächste Thema");
  s.probeOffen = { fach: f.id, thema: null, specs: ka, i: 3, ergebnisse: [null, { teil: ka[1].teil, punkte: 1, max: 2 }], datum: H };
  ok(JSON.stringify(L.migrate(JSON.parse(JSON.stringify(s)))) === JSON.stringify(s), "Camp, Probe mit Punkten und angefangene Prüfung überstehen Speichern und Laden");
  const alt = L.migrate({ muenzen: 77, fach: "mathe", fortschritt: { mathe: { "m-d3": { box: 4, sterne: 2, n: 6, ok: 5, reihe: 3, last: "2026-12-01" } }, geometrie: {} }, camp: { x: 5, figuren: { medaillen: { geraden: 500, kreise: "x" }, training: { geraden: "gestern" } } }, probeOffen: { fach: "figuren", specs: "x" } });
  ok(alt.fach === "figuren" && alt.muenzen === 77 && alt.fortschritt.mathe["m-d3"].sterne === 2 && alt.camp.figuren.medaillen.geraden === 100 && !("kreise" in alt.camp.figuren.medaillen) && alt.probeOffen === null, "alter Stand: Münzen und Sterne bleiben, das Fach führt zum neuen Mathe, kaputte Camp-Daten werden repariert");
  // Ampel
  const a = L.defaults(), K = () => L.koennen(a, f).find((x) => x.id === "k12").stufe;
  ok(K() === "offen", "Ampel: noch nicht geübt"); L.record(a, f.id, "f-senkrecht", false, H); ok(K() === "rot", "Ampel rot");
  for (let i = 0; i < 2; i++) L.record(a, f.id, "f-senkrecht", true, H); ok(K() === "gelb", "Ampel gelb: eine Aufgabe reicht nicht für Grün");
  for (let i = 0; i < 2; i++) L.record(a, f.id, "f-parallel", true, H); ok(K() === "gruen", "Ampel grün");
}

ende();
