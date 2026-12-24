// Lernnest: Oberfläche. Logik steht in logic.js, das Tier in begleiter.js, Inhalte in inhalte-*.js.
(function () {
  "use strict";
  const L = window.LN, TIER = window.LN_TIER, VER = window.LN_VERSION || { n: 0, date: "" };
  const FAECHER = window.LN_FAECHER || [];
  const TEST = window.__LN_TEST || {}; // Testschalter, nur in den automatischen Tests gesetzt
  const KEY = "lernnest-v1", BAK = KEY + "-bak", VOR = KEY + "-vor-laden";
  const app = document.getElementById("app");

  // ================= Speicher: nie verlieren =================
  // Hauptschlüssel, zweite Kopie, IndexedDB-Spiegel und eine Sicherungsdatei zum Speichern und Laden.
  const readKey = (k) => {
    try { const t = localStorage.getItem(k); if (!t) return null; const o = JSON.parse(t); return o && typeof o === "object" && !Array.isArray(o) ? o : null; }
    catch (e) { try { localStorage.setItem(k + "-defekt", localStorage.getItem(k)); } catch (e2) { /* egal */ } return null; }
  };
  function idb(fn) {
    try {
      const q = indexedDB.open("lernnest-save", 1);
      q.onupgradeneeded = () => q.result.createObjectStore("s");
      q.onsuccess = () => { try { fn(q.result); } catch (e) { /* ohne IndexedDB weiter */ } };
      q.onerror = () => fn(null);
    } catch (e) { fn(null); }
  }
  const idbSchreiben = (text) => idb((db) => { if (db) db.transaction("s", "readwrite").objectStore("s").put(text, "stand"); });
  const idbLesen = (cb) => idb((db) => { if (!db) return cb(null); const g = db.transaction("s").objectStore("s").get("stand"); g.onsuccess = () => cb(g.result || null); g.onerror = () => cb(null); });
  let quelle = "haupt";
  function laden() {
    let roh = readKey(KEY);
    if (!roh) { roh = readKey(BAK); quelle = roh ? "kopie" : "neu"; }
    return L.migrate(roh);
  }
  let S = laden();
  let idbTimer = null;
  function speichern() {
    if (TEST.einfrieren) return; // nur in Tests: Speicher von außen verändert, nicht überschreiben
    try {
      const t = JSON.stringify(S);
      localStorage.setItem(KEY, t); localStorage.setItem(BAK, t);
      clearTimeout(idbTimer); idbTimer = setTimeout(() => idbSchreiben(t), 250);
    } catch (e) { /* voll oder privat */ }
    versionAnzeigen();
  }
  if (quelle === "kopie") speichern();
  if (quelle === "neu") idbLesen((t) => {
    if (!t || S.erstellt) return;
    try { const o = JSON.parse(t); if (o && o.erstellt) { S = L.migrate(o); speichern(); ui = startUi(); render(); toast("Dein Spielstand ist wieder da."); } } catch (e) { /* egal */ }
  });
  window.addEventListener("pagehide", () => { if (TEST.einfrieren) return; zeitBuchen(); try { const t = JSON.stringify(S); localStorage.setItem(KEY, t); localStorage.setItem(BAK, t); idbSchreiben(t); } catch (e) { /* egal */ } });
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") { zeitBuchen(); speichern(); if (spielCtrl) spielCtrl.pause(true); }
    else if (spielCtrl && spielCtrl.pausiert) zeigePause();
  });
  function zeigePause() {
    const box = app.querySelector(".spiel"); if (!box || box.querySelector(".spiel-ende")) return;
    const el = document.createElement("div"); el.className = "spiel-ende";
    el.innerHTML = `<div class="dialog"><h2>Pause</h2><div class="knopfzeile" style="justify-content:center"><button class="btn haupt" data-act="spiel-weiter">Weiter</button></div></div>`;
    box.appendChild(el);
  }

  function sicherungSpeichern() {
    const daten = JSON.stringify({ app: "lernnest", version: VER.n, gespeichert: new Date().toISOString(), stand: S });
    const name = "lernnest-sicherung-" + L.heuteISO() + ".json";
    const blob = new Blob([daten], { type: "application/json" });
    const fertig = () => { S.lastBackup = Date.now(); speichern(); toast("Sicherung gespeichert."); if (ui.ansicht === "eltern") render(); };
    try {
      const file = new File([blob], name, { type: "application/json" });
      if (!TEST.download && navigator.canShare && navigator.canShare({ files: [file] })) { navigator.share({ files: [file], title: "Lernnest-Sicherung" }).then(fertig, () => toast("Nicht gespeichert.")); return; }
    } catch (e) { /* dann als Download */ }
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
    fertig();
  }
  function sicherungAusText(text) {
    const o = JSON.parse(String(text).trim());
    const st = o && o.app === "lernnest" && o.stand && typeof o.stand === "object" ? o.stand : null;
    if (!st) throw new Error("keine Sicherung");
    try { localStorage.setItem(VOR, JSON.stringify(S)); } catch (e) { /* egal */ }
    S = L.migrate(st); speichern(); idbSchreiben(JSON.stringify(S));
    ui = startUi(); render(); toast("Sicherung geladen.");
  }
  function sicherungLaden(file) {
    const r = new FileReader();
    r.onload = () => { try { sicherungAusText(r.result); } catch (e) { toast("Diese Datei ist keine Lernnest-Sicherung."); } };
    r.readAsText(file);
  }

  // ================= Hilfen =================
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const heute = () => TEST.heute || L.heuteISO();
  let zs = TEST.seed != null ? TEST.seed >>> 0 : 0;
  const zufall = () => (TEST.seed != null ? (zs = (Math.imul(zs, 1103515245) + 12345) >>> 0) : Math.floor(Math.random() * 4294967296) >>> 0);
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const tierName = () => (S.tier && S.tier.name) || "dein Tier";
  // Name des Hundes zu Hause für die Warum-Texte: aus den Eltern-Einstellungen, sonst der Name des Tiers, wenn es ein Hund ist
  const hundName = () => (S.hund || (S.tier && S.tier.art === "hund" && S.tier.name) || "").trim();
  const mitHund = (text, html) => {
    const n = html ? esc(hundName()) : hundName();
    return String(text).replace(/\{hund3\}/g, () => n || "deinem Hund").replace(/\{hund\}/g, () => n || "dein Hund");
  };
  const fach = () => FAECHER.find((f) => f.id === S.fach) || FAECHER[0];
  const fachById = (id) => FAECHER.find((f) => f.id === id) || null;
  // Fach der laufenden Runde (die gemeinsame Mission mischt Fächer), sonst das gewählte Fach
  const rf = () => (ui && ui.runde && fachById(ui.runde.fachId)) || fach();
  const tag = () => { const d = heute(); return S.tage[d] || (S.tage[d] = { sek: 0, aufgaben: 0, richtig: 0, etappen: 0, mission: false, spiele: 0 }); };
  const tagLesen = () => S.tage[heute()] || { sek: 0, aufgaben: 0, richtig: 0, etappen: 0, mission: false, spiele: 0 };

  function toast(text) {
    document.querySelectorAll(".toast").forEach((x) => x.remove()); // nie mehrere übereinander
    const t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); t.textContent = text;
    document.body.appendChild(t); setTimeout(() => t.classList.add("weg"), 2400); setTimeout(() => t.remove(), 2900);
  }
  let ac = null;
  function ton(stufe) {
    if (!S.einst.toene) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      const o = ac.createOscillator(), g = ac.createGain(), t0 = ac.currentTime;
      o.type = "triangle"; o.frequency.value = 523.25 * Math.pow(2, Math.min(stufe, 12) / 12);
      g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.16, t0 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.35);
      o.connect(g); g.connect(ac.destination); o.start(t0); o.stop(t0 + 0.4);
    } catch (e) { /* ohne Ton */ }
  }
  // sprich("Text") liest deutsch; sprich([["Text", "de"], ["dog", "en"]]) liest Teile in verschiedenen Sprachen
  function sprich(teile) {
    try {
      if (!("speechSynthesis" in window) || !teile) return;
      if (!Array.isArray(teile)) teile = [[teile, "de"]];
      speechSynthesis.cancel();
      const stimmen = speechSynthesis.getVoices();
      for (const [text, lang] of teile) {
        if (!text) continue;
        const u = new SpeechSynthesisUtterance(mitHund(text));
        u.lang = lang === "en" ? "en-GB" : "de-DE"; u.rate = lang === "en" ? 0.85 : 0.95;
        const v = stimmen.find((x) => x.lang === u.lang) || stimmen.find((x) => x.lang.slice(0, 2) === u.lang.slice(0, 2)); if (v) u.voice = v;
        speechSynthesis.speak(u);
      }
    } catch (e) { /* ohne Vorlesen */ }
  }
  function konfetti() {
    if (S.einst.ruhig) return;
    const box = document.createElement("div"); box.className = "konfetti"; box.setAttribute("aria-hidden", "true");
    const farben = ["#f94144", "#f9c74f", "#90be6d", "#577590", "#f3722c", "#43aa8b", "#f8961e"];
    for (let i = 0; i < 46; i++) { const s = document.createElement("i"); s.style.left = Math.random() * 100 + "%"; s.style.background = pick(farben); s.style.animationDelay = Math.random() * 0.35 + "s"; s.style.setProperty("--dreh", Math.floor(Math.random() * 720) + "deg"); box.appendChild(s); }
    document.body.appendChild(box); setTimeout(() => box.remove(), 2600);
  }
  function plusAnzeigen(text) {
    if (S.einst.ruhig) return;
    const z = document.querySelector(".muenzen"); if (!z) return;
    const r = z.getBoundingClientRect();
    const p = document.createElement("div"); p.className = "plus"; p.textContent = text; p.style.left = r.left + "px"; p.style.top = r.bottom + "px";
    document.body.appendChild(p); setTimeout(() => p.remove(), 1200);
  }
  let letzteAktion = 0;
  function zeitBuchen() { const t = Date.now(); if (letzteAktion) tag().sek += Math.min(90, (t - letzteAktion) / 1000); letzteAktion = ui && ui.ansicht === "runde" ? t : 0; }

  const LOB = ["Richtig.", "Stark.", "Läuft.", "Sauber.", "Genau.", "Nice.", "Treffer.", "Top."];
  const LOB_SPAETER = ["Jetzt passt es.", "Gut korrigiert.", "Geschafft."];
  const FAST = ["Fast. Schau noch mal genau hin.", "Knapp daneben.", "Noch nicht ganz. Der Tipp hilft."];
  const LOESUNG = ["So ist es richtig:", "Das war knifflig. So geht es:"];
  const BEWEGUNG = [
    "Steh auf und streck dich ganz hoch, als wolltest du die Decke berühren.",
    "Hüpfe 10-mal auf der Stelle.",
    "Mach 5 Hampelmänner.",
    "Kreise deine Schultern 5-mal nach hinten und 5-mal nach vorn.",
    "Stell dich auf ein Bein und zähle bis 10. Dann das andere Bein.",
    "Schüttle deine Hände und Füße kräftig aus.",
    "Trink einen Schluck Wasser und atme dreimal tief ein und aus.",
    "Lauf einmal durch das Zimmer und wieder zurück.",
    "Mach dich ganz klein wie eine Maus und dann ganz groß wie ein Riese. Dreimal!",
  ];
  const GRUSS = ["Hey {name}", "Hi {name}", "Hey {name}, bereit?"];
  const TOKEN = `<svg class="token" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.8 21 7v10l-9 5.2L3 17V7z" fill="#5FDDBE" stroke="#2fa88a" stroke-width="1.4"/><path d="M12 6.2 16.8 9v6L12 17.8 7.2 15V9z" fill="#2fa88a"/><path d="M10.2 9.4 14.6 12l-4.4 2.6z" fill="#e9fff8"/></svg>`;
  const level = () => L.level(S.punkte);
  // Vorschau der Designs: Hintergrund, Schrift, Akzent (wie in style.css)
  const THEME_FARBEN = { nacht: ["#1E1B36", "#F3F0FF", "#F2773A"], hell: ["#F3F1FA", "#1E1B36", "#E5662A"], ozean: ["#0F2A33", "#E8FBFF", "#FFB347"], sunset: ["#2A1630", "#FFF0F5", "#FF8A5B"], galaxy: ["#0E1030", "#EEF0FF", "#FF5FA2"] };
  const fuell = (s) => s.replace("{name}", esc(S.name || "du")).replace("{tier}", esc(tierName()));

  // ================= Plan =================
  function arbeitInfo(f) {
    let p = S.plan[f.id] || {};
    // Das eingetragene Datum ist vorbei, und mit dem Update kam eine neue Arbeit: Dann gilt die neue
    const neu = f.arbeit && f.arbeit.datum;
    if (neu && p.arbeit && p.arbeit < neu && L.tageBis(heute(), p.arbeit) < 0 && L.tageBis(heute(), neu) >= 0) p = S.plan[f.id] = { start: null, arbeit: null, titel: "" };
    return { datum: p.arbeit || (f.arbeit && f.arbeit.datum) || null, titel: p.titel || (f.arbeit && f.arbeit.titel) || "die Arbeit", start: p.start || null };
  }
  function heutigerPlan(f) {
    const a = arbeitInfo(f);
    // Ein Starttag von einer früheren Arbeit zählt nicht mehr
    if (a.datum && a.start && f.camp && L.tageBis(heute(), a.datum) >= 0 && L.tageBis(a.start, a.datum) > 42) a.start = null;
    if (a.datum && !a.start) { const p = S.plan[f.id] || (S.plan[f.id] = { start: null, arbeit: null, titel: "" }); p.start = heute(); speichern(); a.start = p.start; }
    const p = L.planTag(a.start, a.datum, L.planThemen(f).map((t) => t.id), heute(), f.camp);
    // Ohne Datum: ein Thema nach dem anderen, bis es halbwegs sitzt (dann das nächste)
    if (!a.datum) { const fokus = L.planThemen(f).find((t) => L.bereitschaft(S, f, t.id) < 60); if (fokus) return Object.assign({}, p, { art: "lernen", themen: [fokus.id] }); }
    return p;
  }
  function fakt(f, themen, nr) {
    const liste = f.themen.filter((t) => !themen || themen.includes(t.id)).flatMap((t) => t.fakten || []);
    return liste.length ? liste[Math.abs(nr) % liste.length] : "";
  }
  function warumBox(th) {
    if (!th || !th.warum) return "";
    return `<section class="warum-box"><h2>🐶 ${esc(th.warum.frage)}</h2><p>${esc(th.warum.text)}</p></section>`;
  }
  const themaName = (f, id) => (f.themen.find((t) => t.id === id) || { name: id }).name;
  function planText(f, p) {
    const th = (p.themen || []).map((id) => themaName(f, id)).join(", ");
    switch (p.art) {
      case "lernen": return "Heute neu: " + th;
      case "mix": return "Heute: alles gemischt üben";
      case "camp": return "Training: " + th;
      case "probe": return "Heute: Probe-Arbeit und Schwaches stärken";
      case "wiederholen": return "Heute: in Ruhe wiederholen";
      case "mut": return "Heute ist die Arbeit. Eine kurze Mutmacher-Runde!";
      case "frei": return "Die Arbeit ist vorbei. Ab und zu auffrischen, dann bleibt es im Kopf.";
    }
    return "";
  }

  // Gemeinsame Tagesmission über alle Fächer: Das Fach mit der nächsten Arbeit bekommt den Schwerpunkt
  // (Neues und Festigen), ein anderes Fach wird zum Aufwärmen wiederholt. Kurz vor einer Arbeit nur dieses Fach.
  function missionHeute() {
    const liste = FAECHER.map((f, i) => { const a = arbeitInfo(f); const d = a.datum ? L.tageBis(heute(), a.datum) : null; return { f, i, p: heutigerPlan(f), d: d != null && d >= 0 ? d : null }; });
    liste.sort((x, y) => (x.d == null ? 9999 : x.d) - (y.d == null ? 9999 : y.d) || x.i - y.i);
    // Gleich nahe Arbeit (zum Beispiel beide ohne Datum): Schwerpunkt wechselt jeden Tag
    const gleich = liste.filter((x) => x.d === liste[0].d);
    const h = gleich[((L.tageBis("2026-01-01", heute()) % gleich.length) + gleich.length) % gleich.length];
    const etappen = L.etappenFuer(h.p).map((e) => Object.assign({}, e, { fach: h.f.id }));
    const knapp = h.d != null && h.d <= 2;
    const z = h.d == null ? null : liste.find((x) => x !== h && x.d != null && x.d >= h.d);
    const zwei = z && L.etappenZwei({ fach: h.f.id, tag: h.p, d: h.d }, { fach: z.f.id, tag: z.p, d: z.d }, L.tageBis("2026-01-01", heute()) % 2 === 0);
    if (zwei) return { etappen: zwei, haupt: h, neben: z, knapp, zwei: true };
    // Zum Aufwärmen ein Fach, in dem heute etwas wieder dran ist, sonst irgendein anderes
    const rest = liste.filter((x) => x !== h), dran = rest.filter((x) => L.faelligeTeile(S, x.f, heute()).length);
    const andere = dran.length ? dran : rest;
    const n = andere.length ? andere[((L.tageBis("2026-01-01", heute()) % andere.length) + andere.length) % andere.length] : null;
    if (n && !knapp && etappen.length === 3) {
      const nt = n.p.art === "lernen" ? n.p.themen : null;
      const gesehen = L.fachTeile(n.f).some((t) => L.teilStand(S, n.f.id, t.id).n > 0);
      etappen[0] = { titel: "Aufwärmen", art: gesehen ? "wdh" : "neu", themen: gesehen ? null : (nt || [L.planThemen(n.f)[0].id]), fach: n.f.id };
    }
    return { etappen, haupt: h, neben: n, knapp };
  }
  // Klausur-Camps: alle Fächer mit Camp, deren Arbeit in den nächsten drei Wochen ist, die nächste zuerst
  const campAktiv = (f) => { if (!f || !f.camp) return null; const a = arbeitInfo(f), d = a.datum ? L.tageBis(heute(), a.datum) : null; return d != null && d >= 0 && d <= L.CAMP_TAGE ? { f, d, titel: a.titel } : null; };
  const camps = () => FAECHER.map(campAktiv).filter(Boolean).sort((a, b) => a.d - b.d);
  // Das Camp-Fach, um das es gerade geht: das gewählte Fach, sonst das mit der nächsten Arbeit
  const campFach = () => { const f = fach(); if (f.camp) return f; const c = camps()[0]; return c ? c.f : FAECHER.find((x) => x.camp) || null; };
  const faktor = (f) => L.bonusFaktor(f, arbeitInfo(f).datum, heute());
  const MEDAILLE = { gold: "🥇", silber: "🥈", bronze: "🥉" };
  const fachKurz = (id) => { const f = fachById(id); return f ? (f.kurz || f.name) : ""; };

  // ================= Zustand der Oberfläche =================
  let ui;
  const startUi = () => ({ ansicht: S.erstellt ? "start" : "willkommen", schritt: 1 });
  ui = startUi();
  const gehe = (ansicht, extra) => { zeitBuchen(); ui = Object.assign({ ansicht }, extra || {}); render(); window.scrollTo(0, 0); };

  // ================= Kopfzeile =================
  function kopf(titel, zurueck) {
    const tabs = FAECHER.length > 1 && ui.ansicht === "start"
      ? `<nav class="faecher">${FAECHER.map((f) => `<button class="fach-tab${f === fach() ? " aktiv" : ""}" data-act="fach" data-arg="${esc(f.id)}">${esc(f.icon)} ${esc(f.kurz || f.name)}</button>`).join("")}</nav>`
      : `<h1 class="titel">${zurueck ? `<button class="zurueck" data-act="heim" aria-label="Zurück">‹</button>` : ""}${esc(titel || "Lernnest")}</h1>`;
    return `<header class="kopf">${tabs}<div class="chips"><span class="chip level" aria-label="Level ${level()}">Lv ${level()}</span><span class="chip tokens" aria-label="${S.tokens} Tokens">${TOKEN} <b>${S.tokens}</b></span><div class="muenzen" aria-label="${S.muenzen} Münzen">${TIER.muenze()} <b>${S.muenzen}</b></div></div></header>`;
  }

  // ================= Willkommen =================
  function willkommen() {
    if (ui.schritt === 1) return `<main class="mitte willkommen">
      <div class="gross-tier">${TIER.tierSvg("katze", { mood: "jubel" })}</div>
      <h1>Hallo! Wie heißt du?</h1>
      <input id="name" class="eingabe" maxlength="20" autocomplete="off" autocapitalize="words" placeholder="Dein Vorname" value="${esc(S.name)}">
      <button class="btn haupt" data-act="w-name">Weiter</button></main>`;
    if (ui.schritt === 2) return `<main class="mitte willkommen">
      <h1>Such dir ein Tier aus, ${esc(S.name)}!</h1>
      <p class="leise">Es begleitet dich durch die App und rennt in der Spielhalle. Mit Münzen kaufst du Futter, Outfits und Sachen fürs Zimmer.</p>
      <div class="tierwahl">${Object.keys(TIER.ARTEN).map((a) => `<button class="tierkarte${ui.art === a ? " aktiv" : ""}" data-act="w-tier" data-arg="${a}">${TIER.tierSvg(a, { stufe: 1 })}<span>${TIER.ARTEN[a].name}</span></button>`).join("")}</div>
      <button class="btn haupt" data-act="w-tier-ok" ${ui.art ? "" : "disabled"}>Weiter</button></main>`;
    return `<main class="mitte willkommen">
      <div class="gross-tier">${TIER.tierSvg(ui.art, { mood: "jubel" })}</div>
      <h1>Wie soll dein${ui.art === "katze" ? "e" : ""} ${TIER.ARTEN[ui.art].name} heißen?</h1>
      <input id="tiername" class="eingabe" maxlength="20" autocomplete="off" autocapitalize="words" placeholder="Name für dein Tier">
      <button class="btn haupt" data-act="w-fertig">Fertig</button></main>`;
  }

  // ================= Startseite =================
  function start() {
    const f = fach();
    const p = heutigerPlan(f);
    const t = tagLesen();
    const m = missionHeute();
    const etappen = m.etappen;
    const fertig = t.mission;
    const kiste = (S.fehler[f.id] || []).length;
    // Countdown für jede anstehende Arbeit, die nächste zuerst
    const countdown = FAECHER.map((x) => ({ x, a: arbeitInfo(x) })).filter((o) => o.a.datum && L.tageBis(heute(), o.a.datum) >= 0 && !campAktiv(o.x)) // das Camp zeigt seine Tage selbst
     
      .sort((u, v) => L.tageBis(heute(), u.a.datum) - L.tageBis(heute(), v.a.datum)).slice(0, 2).map(({ x, a }) => {
        const d = L.tageBis(heute(), a.datum);
        return d > 1 ? `Noch <b>${d} Tage</b> bis «${esc(a.titel)}»` : d === 1 ? `Morgen ist «${esc(a.titel)}». ${x.camp ? "Heute die letzten Stationen, dann Tasche packen." : "Heute nur in Ruhe wiederholen."}` : `Heute ist «${esc(a.titel)}». Du hast gut geübt, du schaffst das!`;
      }).join("<br>");
    const mehrere = new Set(etappen.map((e) => e.fach)).size > 1 || FAECHER.length > 1;
    const hp = m.haupt.p, hf = m.haupt.f;
    const kurzPlan = { lernen: () => `Neues zu «${(hp.themen || []).map((id) => themaName(hf, id)).join(", ")}»`, mix: () => "alles gemischt üben", probe: () => "Probe-Arbeit und Schwaches stärken", wiederholen: () => "in Ruhe wiederholen", camp: () => `Trainings im Klausur-Camp (${(hp.themen || []).map((id) => themaName(hf, id)).join(", ")})` }[hp.art];
    // Zwei Arbeiten kurz nacheinander: sagen, was in beiden Fächern dran ist
    const zweiText = () => { const teil = (e) => { const f2 = fachById(e.fach); return `${esc(fachKurz(e.fach))}${e.themen && e.themen.length < L.planThemen(f2).length ? ` «${esc(e.themen.map((id) => themaName(f2, id)).join(", "))}»` : " gemischt"}`; };
      return m.haupt.d === 0 ? `Zuerst ein Mutmacher für ${esc(fachKurz(hf.id))}. Nach der Arbeit geht es mit ${esc(fachKurz(m.neben.f.id))} weiter.` : `Aufwärmen, dann ${etappen.slice(1).map(teil).join(" und ")}. So bist du für beide Arbeiten bereit.`; };
    const missionText = m.zwei ? zweiText() : !mehrere || !kurzPlan ? esc(planText(hf, hp))
      : (m.neben && etappen[0].fach !== hf.id ? `Zum Aufwärmen ${esc(fachKurz(etappen[0].fach))}, dann ` : "") + esc(fachKurz(hf.id) + ": " + kurzPlan());
    const punkte = etappen.map((e, i) => `<span class="etappe-punkt${fertig || i < t.etappen ? " fertig" : ""}" title="${esc(e.titel)}">${fertig || i < t.etappen ? "✓" : i + 1}</span>`).join("");
    const knopf = fertig ? "Bonus-Runde" : t.etappen > 0 ? `Weiter mit Etappe ${t.etappen + 1}` : "Start";
    const lv = level(), von = L.levelStart(lv), bis = L.levelStart(lv + 1);
    const serie = streak();
    const tageWoche = Object.keys(S.tage).filter((d) => L.tageBis(d, heute()) < 7 && L.tageBis(d, heute()) >= 0 && S.tage[d].aufgaben > 0).length;
    const fk = fakt(f, p.themen, L.tageBis("2026-01-01", heute()));
    const spieleHeute = (tagLesen().spiele || 0), rest = Math.max(0, S.einst.spieleProTag - spieleHeute);
    return `${kopf()}<main class="start">
      ${f.beispiel ? `<p class="hinweis">Beispielinhalt zum Ausprobieren. Die echten Aufgaben kommen bald.</p>` : ""}
      <section class="profil-kopf">
        <button class="avatar" data-act="tier" aria-label="Zu ${esc(tierName())}">${TIER.tierSvg(S.tier.art, { stufe: L.stufe(S.punkte), traegt: S.traegt })}</button>
        <div class="profil-text">
          <h1 class="hallo">${fuell(GRUSS[L.tageBis("2026-01-01", heute()) % GRUSS.length])}</h1>
          <div class="level-zeile"><b>Level ${lv}</b><span>${esc(L.rang(lv))}</span><span>${S.punkte - von} von ${bis - von} XP</span></div>
          <div class="xp-balken" aria-hidden="true"><i style="width:${Math.round((100 * (S.punkte - von)) / (bis - von))}%"></i></div>
        </div>
        ${serie > 1 ? `<div class="streak" aria-label="${serie} Tage in Folge geübt">🔥 ${serie}</div>` : ""}
      </section>
      ${countdown ? `<p class="countdown">${countdown}</p>` : ""}
      ${campHeld()}
      <section class="mission">
        <div><h2>${fertig ? "Mission geschafft" : "Mission"}</h2>
        <p>${fertig ? `Für heute erledigt. Bonus-Runde für mehr XP: ${missionText}` : missionText}</p>
        <div class="etappen-punkte" aria-label="Etappen">${punkte}</div></div>
        <button class="btn gross mission-knopf" data-act="mission">${knopf}</button>
      </section>
      ${(() => { const bz = f.themen.filter((x) => x.bonus); if (!bz.length) return ""; const n = f.id === "erdkunde" ? "Europa: alle Länder und Hauptstädte" : bz.map((x) => x.name).join(", ");
        return `<section class="zusatz"><div><h2>🎁 Zusatzaufgabe</h2><p>${esc(n)}. Schaffst du eine Runde, darfst du sofort spielen!</p></div><button class="btn gross" data-act="zusatz">Los</button></section>`; })()}
      <section class="duo">
        <article class="arcade">
          <h2>Spielhalle</h2>
          <div class="tokens-gross">${TOKEN} ${S.tokens}${S.freispiele ? ` <span class="freispiel-chip">+${S.freispiele} Freispiel${S.freispiele > 1 ? "e" : ""}</span>` : ""}</div>
          <p>${!S.einst.spieleProTag ? "Die Spielhalle ist gerade ausgeschaltet." : S.tokens ? (rest ? `Ein Token ist eine Runde. Heute gehen noch ${rest}.` : "Für heute ist die Spielhalle zu.") : `Tokens gibt es für Etappen mit ${L.tokenNoetig(S.einst.etappe)} von ${S.einst.etappe} auf Anhieb richtig.`}</p>
          <div class="knopfzeile"><button class="btn" data-act="spielhalle">Zur Spielhalle</button></div>
        </article>
        <article class="hund-karte" data-act="tier" role="button" tabindex="0" aria-label="Zu ${esc(tierName())}">
          <div class="hund-name"><span class="mini-avatar">${TIER.tierSvg(S.tier.art, { stufe: L.stufe(S.punkte), traegt: S.traegt })}</span>${esc(tierName())}</div>
          <div class="sprechblase">${fk ? `<b>Fun Fact:</b> ${esc(fk)}` : "Tipp: Füttere mich mit deinen Münzen."}</div>
        </article>
      </section>
      <section class="kacheln">
        <button class="kachel" data-act="themen"><span>🎯</span>Üben</button>
        ${hatErklaerung(f) ? `<button class="kachel" data-act="erklaerungen"><span>📺</span>So geht's${erklOffen(f) ? ` <b class="zahl-badge">${erklOffen(f)}</b>` : ""}</button>` : ""}
        <button class="kachel" data-act="kiste" ${kiste ? "" : "disabled"}><span>🧩</span>Fehler${kiste ? ` <b class="zahl-badge">${kiste}</b>` : ""}</button>
        <button class="kachel" data-act="karten"><span>📖</span>Karten</button>
        <button class="kachel" data-act="probe-start"><span>📝</span>Probe</button>
        ${(() => { const a = L.auftraege(f); const offen = a.filter((x) => !S.auftraege[x.id]).length; return a.length ? `<button class="kachel" data-act="auftraege"><span>⚡</span>Challenges${offen ? ` <b class="zahl-badge">${offen}</b>` : ""}</button>` : ""; })()}
      </section>
      <footer class="fuss">
        <span>${tageWoche ? `Diese Woche an ${tageWoche} ${tageWoche === 1 ? "Tag" : "Tagen"} geübt` : "Neue Woche, neue XP."}</span>
        <button id="eltern-knopf" class="eltern-knopf" type="button" aria-label="Für Eltern: gedrückt halten"><span class="fuell"></span><span class="text">Für Eltern: gedrückt halten</span></button>
      </footer></main>`;
  }
  // Tage in Folge mit Übung (heute zählt, wenn schon geübt; sonst ab gestern)
  function streak() {
    let n = 0, d = heute();
    if (!(S.tage[d] && S.tage[d].aufgaben > 0)) d = L.plusTage(d, -1);
    while (S.tage[d] && S.tage[d].aufgaben > 0) { n++; d = L.plusTage(d, -1); }
    return n;
  }

  // ================= Runden =================
  // Eine Runde besteht aus Etappen; jede Etappe hat einige Aufgaben. Mission = 3 Etappen mit Bewegungspause.
  function starteRunde(typ, etappen, titel) {
    ui = { ansicht: "etappe-start", runde: { typ, titel, etappen, nr: 0, mission: typ === "mission" && !tag().mission, log: [] } };
    if (ui.runde.mission) ui.runde.nr = Math.min(tag().etappen, etappen.length - 1);
    render();
  }
  function bereiteEtappe() {
    const R = ui.runde, e = R.etappen[R.nr], f = fachById(e.fach) || fach();
    R.fachId = f.id;
    const n = e.n || S.einst.etappe;
    R.specs = L.buildEtappe(f, S, { n, seed: zufall(), art: e.art, themen: e.themen, heute: heute() });
    R.i = -1; R.richtig = 0; R.ersteRichtig = 0; R.serie = 0; R.nochmal = 0; R.muenzenStart = S.muenzen;
    R.anzahl = R.specs.length; R.xpStart = S.punkte; R.levelStart = L.level(S.punkte); R.tokensStart = S.tokens;
    if (!R.specs.length) { toast("Hier gibt es gerade nichts zu üben."); gehe("start"); return false; }
    return true;
  }
  // Ganz neue Sachen zuerst zeigen, dann fragen: Vokabeln, Begriffe, Bilder und Merkbilder, die gleich zum ersten Mal
  // drankommen. Themen mit eigener Erklärung («So geht's») brauchen das nicht.
  function neueKarten(R) {
    const f = rf(), out = [], schon = new Set();
    const dazu = (key, x) => { if (!schon.has(key)) { schon.add(key); out.push(x); } };
    for (const s of R.specs) {
      const t = L.teilById(f, s.teil), k = t && t.karte, th = t && f.themen.find((x) => x.id === t.thema);
      if (!k || (th.erklaerung && th.erklaerung.length) || L.teilStand(S, f.id, t.id).n > 0) continue;
      if (k.typ === "vokabel" || k.typ === "begriff" || k.typ === "bild") dazu(k.id, { art: k.typ, k });
      else { const m = merkPaar(f, k); if (m) dazu(m.zahl, Object.assign({ art: "paar" }, m)); }
    }
    return out;
  }
  // 100er-Liste: Zahl und Bild aus einer Karte lesen, egal in welche Richtung sie fragt
  function merkPaar(f, k) {
    if (f.id !== "merkliste") return null;
    const z = k.typ === "frage" && k.frage.match(/zur (\d+)\?/), b = k.typ === "zahl" && k.frage.match(/«([^»]+)»/);
    return z ? { zahl: Number(z[1]), bild: k.antwort } : b ? { zahl: k.antwort, bild: b[1] } : null;
  }
  function neuSeite() {
    const R = ui.runde, f = rf(), neu = R.neu || [];
    const vok = neu.filter((x) => x.art === "vokabel"), paare = neu.filter((x) => x.art === "paar").sort((a, b) => a.zahl - b.zahl), rest = neu.filter((x) => x.art !== "vokabel" && x.art !== "paar");
    const rat = vok.length ? "Sag jedes Wort einmal laut und schau genau hin, wie man es schreibt." : paare.length ? "Stell dir zu jeder Zahl ihr Bild vor, möglichst verrückt. Je verrückter, desto besser bleibt es hängen." : "Schau es dir in Ruhe an.";
    return `${kopf("Neu für dich", true)}<main class="liste neu-seite">
      <p class="untertitel">${esc(rat)} Danach probierst du, was schon hängen geblieben ist.</p>
      ${vok.length ? vokTabelle(vok.map((x) => x.k)) : ""}
      ${paare.length ? `<div class="merk-paare">${paare.map((x) => `<div class="merk-paar"><b>${x.zahl}</b><span>${esc(x.bild)}</span></div>`).join("")}</div>` : ""}
      ${rest.map((x) => lernkarte(f, x.k)).join("")}
      <button class="btn haupt gross" data-act="neu-los">Los, frag mich!</button></main>`;
  }
  function naechsteAufgabe() {
    const R = ui.runde; R.i++;
    if (R.i >= R.specs.length) return etappeFertig();
    const s = R.specs[R.i];
    R.task = L.makeTask(rf(), s.teil, s.modus, s.seed);
    if (!R.task) return naechsteAufgabe();
    R.versuche = 0; R.status = "offen"; R.antwort = startAntwort(R.task); R.wahl = null; R.falsch = []; R.tippOffen = false; R.hinweis = ""; R.bossBonus = false; R.geraten = false; R.verwechslung = ""; R.fest = []; R.aufgedeckt = false; R.haken = [];
    R.div = R.task.art === "division" ? { pos: 0, eingabe: "", fehlerHier: 0, hinweis: "", geholfen: false, combo: 0 } : null;
    ui.ansicht = "runde"; letzteAktion = Date.now();
    render();
    if (S.einst.vorlesen) vorlesen();
  }
  function startAntwort(t) {
    switch (t.art) {
      case "reihe": return t.items.map(() => null);
      case "luecke": return t.loesung.map(() => null);
      case "paare": return {};
      case "mehr": return [];
      case "ergebnis": return { q: "", r: "" };
      case "koord": return { x: "", y: "" };
      case "gitter": return t.schritte.map(() => null);
      default: return "";
    }
  }
  // Lernstand eintragen und für den Rückblick am Ende merken, was besser wurde und was noch wackelt
  function merke(ok, opt) {
    const R = ui.runde, f = rf(), t = R.task, vorher = L.teilStand(S, f.id, t.teil).box;
    const nochmal = !!(R.specs[R.i] && R.specs[R.i].nochmal);
    const p = L.record(S, f.id, t.teil, ok, heute(), Object.assign({ nochmal }, opt));
    if (!nochmal) (R.log = R.log || []).push({ fach: f.id, teil: t.teil, ok: ok && !(opt && opt.tipp), besser: p.box > vorher });
  }
  const maxVersuche = (t) => (t.art === "wahr" || (t.art === "wahl" && t.optionen.length <= 2) ? 1 : 2);

  function pruefe(antwort) {
    const R = ui.runde, t = R.task, f = rf();
    if (R.status !== "offen" && R.status !== "tipp") return;
    const r = L.check(t, antwort);
    if (!r.ok && r.leer) { toast("Schreib zuerst etwas hinein."); return; }
    zeitBuchen();
    const T = tag();
    if (r.ok) return belohneRichtig(R.versuche === 0 && !R.tippOffen, r);
    R.versuche++; R.serie = 0;
    R.hinweis = r.hinweis || (r.grossKlein ? "Achte auf Groß- und Kleinschreibung: Englische Nomen schreibt man klein." : r.fast ? "Ganz knapp! Ein kleiner Schreibfehler, schau genau auf jeden Buchstaben." : "");
    R.verwechslung = r.verwechselt ? `«${r.verwechselt}» ist etwas anderes. Verwechsle die beiden nicht.` : L.verwechslung(f, t, antwort);
    if (R.versuche === 1) merke(false);
    // Teilweise Richtiges bleibt stehen, Falsches wird zurückgelegt
    if (t.art === "wahl" || t.art === "tippen" || t.art === "detektiv") R.falsch.push(antwort);
    if (t.art === "reihe") R.antwort = R.antwort.map((x, i) => (r.richtig[i] ? x : null));
    if (t.art === "luecke") R.antwort = R.antwort.map((x, i) => (r.richtig[i] ? x : null));
    if (t.art === "paare") { const neu = {}; for (const l of Object.keys(R.antwort)) if (!r.falsch.includes(l)) neu[l] = R.antwort[l]; R.antwort = neu; R.wahl = null; }
    if (t.art === "gitter") { R.antwort = R.antwort.map((x, i) => (r.richtig[i] ? x : null)); R.fest = r.richtig.slice(); }
    if (t.art === "mehr") { R.falsch = r.falsch; R.antwort = R.antwort.filter((x) => !r.falsch.includes(x)); R.fehlt = r.fehlt.length > 0; }
    if (R.versuche >= maxVersuche(t)) zeigeLoesung(pick(LOESUNG));
    else { R.status = "tipp"; R.text = pick(FAST); }
    speichern(); render();
  }
  // Richtig gelöst: Münzen nur auf Anhieb, Combo alle fünf in Folge, bei Boss-Aufgaben ohne Fehler ein Extra
  function belohneRichtig(erster, r) {
    const R = ui.runde, t = R.task, f = rf(), T = tag();
    if (R.versuche === 0) merke(true, { tipp: !erster });
    R.status = "richtig"; R.richtig++;
    R.serie = erster ? R.serie + 1 : 0;
    // Auf Anhieb zählt nur bei den Aufgaben der Etappe, nicht bei den wiederholten
    if (erster && !(R.specs[R.i] && R.specs[R.i].nochmal)) R.ersteRichtig++;
    const fk = faktor(f); // Klausur-Bonus: doppelt bis zur Arbeit
    let m = erster ? L.LOHN.richtig : L.LOHN.spaeter;
    if (erster && R.serie > 0 && R.serie % L.LOHN.combo === 0) m += L.LOHN.comboBonus;
    if (erster && t.boss) { m += L.LOHN.bossMuenzen; S.punkte += L.LOHN.punkteBoss * fk; R.bossBonus = true; }
    m *= fk;
    S.muenzen += m; S.punkte += (erster ? L.LOHN.punkteRichtig : L.LOHN.punkteSpaeter) * fk;
    T.aufgaben++; T.richtig++;
    R.lob = R.versuche > 0 ? pick(LOB_SPAETER) : erster ? pick(LOB) : "Richtig, und gut, dass du dir einen Tipp geholt hast.";
    R.exakt = !r || r.exakt !== false;
    R.perfekt = erster && t.art === "division";
    ton(R.serie);
    speichern(); render(); if (m) plusAnzeigen("+" + m);
    if (R.perfekt || R.bossBonus) konfetti();
    if (S.einst.vorlesen && t.englisch) sprich([[t.englisch, "en"]]);
  }
  // Lösung zeigen; die Aufgabe kommt am Ende der Etappe mit neuem Startwert noch einmal (höchstens zweimal pro Etappe)
  function zeigeLoesung(text) {
    const R = ui.runde, t = R.task;
    R.status = "loesung"; R.text = text;
    tag().aufgaben++;
    if (R.nochmal < 2) { R.nochmal++; R.specs.push({ teil: t.teil, modus: t.modus, seed: zufall(), nochmal: true }); }
  }
  // Zeichenaufgabe auf Papier, selbst geprüft: Ehrlich prüfen lohnt sich, auch wenn noch nicht alles passt.
  function selbstFertig(wert) {
    const R = ui.runde, t = R.task, f = rf(); if (R.status !== "offen" || !R.aufgedeckt) return;
    if (wert === "ja") return belohneRichtig(!R.tippOffen, null);
    zeitBuchen(); merke(false); R.serie = 0; R.versuche = 1;
    if (wert === "fast") { belohneRichtig(false, null); R.lob = t.schreibt ? "Das Wichtigste steht da. Schau noch mal, was gefehlt hat." : "Ehrlich geprüft. Beim nächsten Mal passt es ganz."; render(); return; }
    const m = L.LOHN.spaeter * faktor(f);
    S.muenzen += m; tag().aufgaben++; R.status = "loesung"; R.text = "Gut, dass du ehrlich bist.";
    speichern(); render(); plusAnzeigen("+" + m);
  }
  // Rechen-Werkstatt: jede Eingabe wird sofort geprüft. Nach zwei Fehlern an derselben Stelle trägt die App die
  // richtige Zahl ein und erklärt sie. Auf Anhieb zählt nur eine Rechnung ganz ohne Fehler und ohne Tipp.
  function divEingabe(wert) {
    const R = ui.runde, t = R.task, D = R.div, f = rf();
    if (!D || (R.status !== "offen" && R.status !== "tipp")) return;
    const m = t.ablauf[D.pos];
    const r = L.divPruefe(t, D.pos, wert);
    if (r.leer) { toast("Tippe zuerst eine Zahl."); return; }
    zeitBuchen();
    if (r.ok) {
      D.pos++; D.eingabe = ""; D.fehlerHier = 0; D.hinweis = ""; D.combo++;
      if (m.typ !== "start" && m.typ !== "runter") ton(Math.min(9, D.combo));
      if (t.ablauf[D.pos].typ === "fertig") return divFertig();
      render(); return;
    }
    if (R.versuche === 0) merke(false);
    R.versuche++; R.serie = 0; D.combo = 0; D.fehlerHier++; D.eingabe = "";
    if (D.fehlerHier >= 2) {
      const richtig = m.typ === "start" ? t.div.ziffern.slice(0, t.div.anfang).join("") : m.wert;
      D.geholfen = true; D.fehlerHier = 0; D.pos++;
      D.hinweis = (r.text ? r.text + " " : "") + "Richtig ist " + richtig + ". Ich trage es für dich ein.";
      if (t.ablauf[D.pos].typ === "fertig") { speichern(); return divFertig(); }
    } else D.hinweis = r.text || "Noch nicht. Schau noch mal genau hin.";
    speichern(); render();
  }
  function divFertig() {
    const R = ui.runde, D = R.div;
    if (D.geholfen) { zeigeLoesung("Geschafft, mit etwas Hilfe."); speichern(); render(); return; }
    belohneRichtig(R.versuche === 0 && !R.tippOffen, null);
  }
  // Belohnung nach Leistung: Token nur mit 80 % auf Anhieb, Münzen ab der Hälfte, Mission gibt einen Token extra
  function etappeFertig() {
    const R = ui.runde;
    const anzahl = R.anzahl || R.specs.length;
    const quote = anzahl ? R.ersteRichtig / anzahl : 0;
    const b = { quote, ersteRichtig: R.ersteRichtig, anzahl, muenzen: 0, xp: 0, tokens: 0, noetig: L.tokenNoetig(anzahl) };
    const ef = rf(), fk = faktor(ef), ee = R.etappen[R.nr];
    if (quote >= 0.5) { S.muenzen += L.LOHN.etappe * fk; }
    if (quote >= 0.8) { S.punkte += L.LOHN.punkteEtappe * fk; }
    if (ef.camp && ee && ee.themen && ee.themen.length <= 2) { ee.themen.forEach((id) => { const th = ef.themen.find((x) => x.id === id); if (th && !th.bonus) { L.campTraining(S, ef.id, id, heute()); R.station = id; } }); }
    if (R.ersteRichtig >= b.noetig && R.typ !== "kiste") { S.tokens += 1; b.tokens += 1; }
    // Zusatzaufgaben (Bonus-Themen): mit mindestens der Hälfte auf Anhieb sofort ein Freispiel
    if (istZusatz(R) && quote >= 0.5) { S.freispiele = Math.min(20, (S.freispiele || 0) + 1); b.freispiel = 1; }
    const missionFertig = R.mission && R.nr + 1 >= R.etappen.length;
    if (R.mission) {
      const T = tag(); T.etappen = Math.max(T.etappen, R.nr + 1);
      if (missionFertig) { T.mission = true; S.muenzen += L.LOHN.mission * fk; S.punkte += L.LOHN.punkteMission * fk; S.tokens += 1; b.tokens += 1; b.freund = L.freundschaftsTag(S, heute()); }
    }
    b.muenzen = S.muenzen - R.muenzenStart; b.xp = S.punkte - R.xpStart;
    R.belohnung = b;
    speichern();
    ui.ansicht = missionFertig ? "mission-ende" : R.nr + 1 < R.etappen.length ? "etappe-ende" : "runde-ende";
    letzteAktion = 0;
    pruefeLevelUp(R.levelStart);
    render(); if (missionFertig || ui.levelUp) konfetti(); ton(12);
  }
  function istZusatz(R) {
    const e = R.etappen && R.etappen[R.nr];
    if (!e || !e.themen || !e.themen.length) return false;
    const fx = FAECHER.find((x) => x.id === e.fach) || fach();
    return e.themen.every((id) => { const th = fx.themen.find((x) => x.id === id); return th && th.bonus; });
  }
  function pruefeLevelUp(vorher) {
    const jetzt = L.level(S.punkte);
    if (jetzt > vorher) ui.levelUp = { n: jetzt, rang: L.rang(jetzt), neu: L.THEMES.filter((t) => t.ab > vorher && t.ab <= jetzt).map((t) => t.name) };
  }
  function belohnungHtml(b) {
    if (!b) return "";
    return `<div class="belohnung">${b.xp ? `<span>+${b.xp} XP</span>` : ""}${b.muenzen ? `<span>+${b.muenzen} ${TIER.muenze()}</span>` : ""}${b.tokens ? `<span class="neu">+${b.tokens} ${TOKEN}</span>` : ""}${b.freispiel ? `<span class="neu">+1 Freispiel 🎮</span>` : ""}</div>`;
  }

  function rundeKopf() {
    const R = ui.runde;
    const e = R.etappen[R.nr];
    const titel = (FAECHER.length > 1 ? rf().icon + " " : "") + (R.typ === "probe" ? "Probe-Arbeit" : R.etappen.length > 1 ? `Etappe ${R.nr + 1} von ${R.etappen.length}: ${e.titel}` : (R.titel || e.titel));
    const dots = R.specs.map((_, i) => `<i class="${i < R.i ? "fertig" : i === R.i ? "jetzt" : ""}"></i>`).join("");
    const mood = R.status === "richtig" ? "jubel" : "froh";
    return `<header class="kopf runde-kopf">
      <button class="zurueck" data-act="pause-runde" aria-label="Pause, zurück zur Startseite">✕</button>
      <div class="runde-info"><div class="runde-titel">${esc(titel)}</div><div class="fortschritt" aria-label="Aufgabe ${R.i + 1} von ${R.specs.length}">${dots}</div></div>
      ${R.serie >= 3 ? `<span class="combo" aria-label="${R.serie} richtig in Folge">Combo ${R.serie}</span>` : ""}
      <div class="mini-tier ${R.status === "richtig" && !S.einst.ruhig ? "huepf" : ""}">${TIER.tierSvg(S.tier.art, { mood, stufe: L.stufe(S.punkte), traegt: S.traegt })}</div>
      <div class="muenzen">${TIER.muenze()} <b>${S.muenzen}</b></div></header>`;
  }

  // ---------- Bild mit Nummern ----------
  function figHtml(t, R, probe) {
    if (t.fig.welt) {
      // Weltkarte: ganze Kontinente und Meere sind antippbar, kein Zielen auf kleine Punkte
      const offen = probe || R.status === "offen" || R.status === "tipp";
      const zeige = !probe && (R.status === "loesung" || R.status === "richtig");
      return `<figure class="fig welt-fig">${window.LN_KARTE ? window.LN_KARTE.svg({ karte: t.fig.karte, ausschnitt: t.fig.ausschnitt, staedte: t.fig.staedte, stadtNamen: zeige && !!t.fig.staedte, markiert: t.fig.markiert, tippen: t.fig.tippen && offen, ziele: t.fig.ziele, falsch: probe || !t.fig.tippen ? [] : R.falsch, richtig: zeige && t.fig.tippen ? t.loesung : null, gewaehlt: probe && t.fig.tippen ? R.antwort : null, aequator: t.fig.karte !== "europa" }) : ""}</figure>`;
    }
    const k = rf().themen.flatMap((th) => th.karten).find((x) => x.id === t.fig.karte);
    if (!k) return "";
    const zeigeLoesung = R.status === "loesung" || R.status === "richtig";
    const marken = k.marken.map((m) => {
      let cls = "marke";
      if (t.fig.tippen) {
        cls += " tippbar";
        if (!probe && R.falsch.includes(m.nr)) cls += " falsch";
        if (probe && R.antwort === m.nr) cls += " gewaehlt";
        if (!probe && zeigeLoesung && m.nr === t.loesung) cls += " richtig";
        const offen = !probe && (R.status === "offen" || R.status === "tipp") || probe;
        return `<g class="${cls}" ${offen ? `data-act="tippen" data-arg="${m.nr}" role="button" tabindex="0" aria-label="Stelle"` : ""}><circle class="treffer" cx="${m.x}" cy="${m.y}" r="20"/><circle class="ring" cx="${m.x}" cy="${m.y}" r="14"/><circle class="kern" cx="${m.x}" cy="${m.y}" r="5"/></g>`;
      }
      if (m.nr === t.fig.markiert) cls += " markiert";
      else cls += " leise";
      return `<g class="${cls}"><circle cx="${m.x}" cy="${m.y}" r="13"/><text x="${m.x}" y="${m.y + 5}" text-anchor="middle">${m.nr}</text></g>`;
    }).join("");
    // Beim Antippen zählt die nächstgelegene Stelle, so trifft man auch auf kleinen Bildschirmen
    const tippBild = t.fig.tippen && (probe || R.status === "offen" || R.status === "tipp");
    return `<figure class="fig"><svg viewBox="${esc(k.viewBox)}" role="img" aria-label="${esc(k.titel || "Bild")}" ${tippBild ? 'data-act="tippen-bild"' : ""}>${k.svg}${marken}</svg></figure>`;
  }

  // ---------- Mathe: Rechnung auf Karopapier ----------
  // Zeichnet eine schriftliche Division wie im Heft. lay: { ziffern, b, schritte, quotientText, rest }.
  // opt.ablauf und opt.pos: nur die Schritte vor pos sind sichtbar, an pos steht die Eingabe (opt.eingabe).
  // opt.zeilen: Detektiv, jede Zeile ist antippbar ({ id: Klasse }). Ohne ablauf ist alles sichtbar.
  const divLayout = (t) => ({ ziffern: t.div.ziffern, b: t.div.b, schritte: t.div.schritte, quotientText: String(t.div.quotient), rest: t.div.rest });
  function rechnungHtml(lay, opt) {
    opt = opt || {};
    const n = lay.ziffern.length, B = String(lay.b), S = lay.schritte, ablauf = opt.ablauf || null;
    const pos = ablauf ? opt.pos : Infinity;
    const idx = {}; if (ablauf) ablauf.forEach((m, i) => { idx[m.typ + (m.s != null ? m.s : "")] = i; });
    const zeig = (k) => !ablauf || idx[k] < pos, jetzt = (k) => !!ablauf && idx[k] === pos;
    const nk = (k) => (ablauf && idx[k] === pos - 1 ? " neu" : ""); // gerade eingetragen: kleine Animation
    const cQ = n + 4 + B.length, qLen = Math.max(S.length, String(lay.quotientText || "").length);
    const spalten = cQ + qLen + B.length; // Platz für «R» und den Rest
    const zellen = {}; // "zeile,spalte" -> { t, k }
    const setze = (r, c, t, k) => { const key = r + "," + c, alt = zellen[key]; zellen[key] = { r, c, t: t != null ? t : alt ? alt.t : "", k: ((alt ? alt.k : "") + " " + (k || "")).trim() }; };
    const strich = (r, von, bis) => { for (let c = von; c <= bis; c++) setze(r, c, null, "u"); };
    const eingabe = (r, c, typ) => {
      const e = String(opt.eingabe || "");
      if (!e) setze(r, c, "", "cursor");
      else for (let i = 0; i < e.length; i++) setze(r, c - e.length + 1 + i, e[i], "eingabe" + (i === e.length - 1 ? " cursor" : ""));
      if (typ === "produkt") setze(r, c - Math.max(1, e.length), "−", "leise");
    };
    // Zeile 1: Dividend : Divisor = Ergebnis
    const anfang = (S[0] ? S[0].ende : 0) + 1;
    lay.ziffern.forEach((d, j) => {
      let k = "";
      if (zeig("start") && j < anfang && ablauf) k = "anfang";
      const s = S.findIndex((x, i) => i > 0 && x.ende === j);
      if (s > 0 && zeig("runter" + (s - 1)) && ablauf) k = "geholt";
      if (s > 0 && jetzt("runter" + (s - 1))) k = "ziel";
      if (jetzt("start")) k = "waehlbar";
      setze(1, j + 2, String(d), k);
    });
    setze(1, n + 2, ":", "zeichen");
    for (let i = 0; i < B.length; i++) setze(1, n + 3 + i, B[i], "divisor");
    setze(1, n + 3 + B.length, "=", "zeichen");
    if (!ablauf) String(lay.quotientText).split("").forEach((d, i) => setze(1, cQ + i, d, "ergebnis"));
    else S.forEach((s, k) => { if (zeig("ziffer" + k)) setze(1, cQ + k, String(s.ziffer), "ergebnis" + nk("ziffer" + k)); else if (jetzt("ziffer" + k)) eingabe(1, cQ + k, "ziffer"); });
    const fertig = !ablauf || idx.fertig <= pos;
    const qEnde = cQ + (ablauf ? S.length : String(lay.quotientText).length);
    if (fertig && lay.rest) { setze(1, qEnde, "R", "zeichen rest"); String(lay.rest).split("").forEach((d, i) => setze(1, qEnde + 1 + i, d, "ergebnis rest")); }
    // Für jeden Schritt: Produkt mit Minus und Strich, darunter die Differenz und die heruntergeholte Ziffer
    S.forEach((s, k) => {
      const c = s.ende + 2, rP = 2 + 2 * k, rD = 3 + 2 * k;
      const teilVon = k === 0 ? 2 : c - String(S[k - 1].diff).length;
      if (zeig("produkt" + k)) {
        const p = String(s.produkt);
        for (let i = 0; i < p.length; i++) setze(rP, c - p.length + 1 + i, p[i], nk("produkt" + k));
        setze(rP, c - p.length, "−", "zeichen");
        strich(rP, Math.min(c - p.length, teilVon), c);
      } else if (jetzt("produkt" + k)) eingabe(rP, c, "produkt");
      if (zeig("diff" + k)) { const d = String(s.diff); for (let i = 0; i < d.length; i++) setze(rD, c - d.length + 1 + i, d[i], (k === S.length - 1 && lay.rest && fertig ? "rest" : "") + nk("diff" + k)); }
      else if (jetzt("diff" + k)) eingabe(rD, c, "diff");
      if (k < S.length - 1) {
        if (zeig("runter" + k)) setze(rD, c + 1, String(lay.ziffern[s.ende + 1]), "runter" + nk("runter" + k));
        else if (jetzt("runter" + k)) setze(rD, c + 1, "↓", "ziel");
      }
    });
    let h = "";
    for (const key of Object.keys(zellen)) { const z = zellen[key]; h += `<span class="z ${z.k}" style="grid-row:${z.r};grid-column:${z.c}">${esc(z.t)}</span>`; }
    // Detektiv: jede Zeile als Knopf unter den Ziffern
    if (opt.zeilen) for (const id of Object.keys(opt.zeilen)) {
      const st = opt.zeilen[id];
      const r = id === "q" ? 1 : id[0] === "p" ? 2 + 2 * Number(id.slice(1)) : 3 + 2 * Number(id.slice(1));
      const von = id === "q" ? cQ - 1 : 1, bis = id === "q" ? spalten + 1 : spalten + 1;
      const name = id === "q" ? "Ergebnis" : (id[0] === "p" ? "Malnehmen" : "Minus") + " in Schritt " + (Number(id.slice(1)) + 1);
      const aus = !opt.zeilenAktiv || st === "falsch";
      h += `<button class="zeile ${st}" style="grid-row:${r};grid-column:${von} / ${bis}" data-act="zeile" data-arg="${id}" aria-label="${name}" ${aus ? "disabled" : ""}></button>`;
    }
    return `<div class="rechnung${opt.zeilen ? " detektiv" : ""}" style="--spalten:${spalten};--zeilen:${1 + 2 * S.length};grid-template-columns:repeat(${spalten},var(--zelle));grid-template-rows:repeat(${1 + 2 * S.length},var(--zeile))" role="group" aria-label="${esc(L.divText(Number(lay.ziffern.join("")), lay.b))}">${h}</div>`;
  }
  // Einmaleins-Leiter: die Vielfachen des Divisors zum Nachschauen
  const leiterHtml = (b) => `<div class="leiter" aria-label="Einmaleins-Leiter von ${b}"><b>Leiter</b>${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => `<span>${i} · ${b} = <b>${i * b}</b></span>`).join("")}</div>`;
  const MOVES = [["÷", "Teilen"], ["×", "Mal"], ["−", "Minus"], ["↓", "Runter"]];
  function divPrompt(t, m) {
    const b = t.div.b, s = m.s != null ? t.div.schritte[m.s] : null, gefuehrt = t.stufe === 0;
    switch (m.typ) {
      case "start": return gefuehrt ? `Womit fängst du an? Die ${b} muss hineinpassen. Nimm so wenige Ziffern wie möglich.` : "Womit fängst du an?";
      case "ziffer": return gefuehrt ? `Teilen: Wie oft passt ${b} in ${s.teil}?` : "Teilen";
      case "produkt": return gefuehrt ? `Mal: ${s.ziffer} · ${b} = ?` : "Mal";
      case "diff": return gefuehrt ? `Minus: ${s.teil} − ${s.produkt} = ?` : "Minus";
      case "runter": return gefuehrt ? `Runter: Hol die nächste Ziffer herunter, die ${m.wert}.` : "Runter";
    }
    return "";
  }
  function werkstattHtml(t, R, fertig) {
    const D = R.div || { pos: 0, eingabe: "" };
    const m = t.ablauf[Math.min(D.pos, t.ablauf.length - 1)];
    const moveNr = { ziffer: 0, produkt: 1, diff: 2, runter: 3 }[m.typ];
    let h = `<div class="moves" aria-hidden="true">${MOVES.map(([z, name], i) => `<span class="move${!fertig && i === moveNr ? " an" : ""}${D.combo >= 4 && !fertig ? " heiss" : ""}"><b>${z}</b>${name}</span>`).join("")}</div>`;
    if (!fertig) h += `<p class="prompt${D.hinweis ? " fehler" : ""}" role="status">${esc(D.hinweis || divPrompt(t, m))}</p>`;
    h += `<div class="werkstatt"><div class="werkstatt-blatt">${rechnungHtml(divLayout(t), { ablauf: t.ablauf, pos: fertig ? t.ablauf.length : D.pos, eingabe: D.eingabe })}`;
    if (!fertig && (t.stufe === 0 || R.tippOffen)) h += leiterHtml(t.div.b);
    h += `</div>`;
    if (!fertig) {
      if (m.typ === "start") h += `<div class="anfang-wahl">${t.anfaenge.map((a, i) => `<button class="option" data-act="div-start" data-arg="${i}">${a}</button>`).join("")}</div>`;
      else if (m.typ === "runter") h += `<div class="runter-platz"><button class="btn haupt gross" data-act="div-runter">↓ ${t.stufe === 0 ? "Die " + m.wert + " runterholen" : "Runterholen"}</button></div>`;
      else h += `<div class="ziffernblock" role="group" aria-label="Ziffern">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => `<button data-act="np" data-arg="${d}">${d}</button>`).join("")}<button data-act="np-weg" aria-label="Löschen" ${D.eingabe ? "" : "disabled"}>⌫</button><button data-act="np" data-arg="0">0</button><button class="ok" data-act="np-ok" aria-label="Fertig" ${D.eingabe ? "" : "disabled"}>OK</button></div>`;
    }
    return h + `</div>`;
  }

  // ---------- Aufgabe anzeigen ----------
  function aufgabeHtml(t, R, probe) {
    const fertig = !probe && (R.status === "richtig" || R.status === "loesung");
    const loes = !probe && R.status === "loesung";
    let h = `<div class="frage-zeile"><h2 class="frage">${t.boss ? `<span class="boss">Boss-Level</span> ` : ""}${esc(t.papier && t.art !== "selbst" ? "Zeichne auf Papier" : t.frage)}</h2>${t.art === "division" && !probe ? `<button class="vorlesen" data-act="div-hilfe" aria-label="Wie ging das noch mal?">?</button>` : ""}<button class="vorlesen" data-act="vorlesen" aria-label="Vorlesen">🔊</button></div>`;
    if (t.text && t.art !== "division") h += `<p class="aufgaben-text${t.art === "wahr" ? " satz" : ""}"${t.textSprache === "en" ? ' lang="en"' : ""}>${esc(t.text)}${t.textSprache === "en" && t.modus === "en-de-wahl" ? ` <button class="vorlesen klein inline" data-act="sag-en" data-arg="${esc(t.text)}" aria-label="Englisch anhören">🔊</button>` : ""}</p>`;
    if (t.fig) h += figHtml(t, R, probe);
    if (t.papier) h += papierHtml(t);
    if (t.loesungBild && fertig) h += `<figure class="fig geo-fig">${t.loesungBild}</figure>`;
    else if (t.bild) h += `<figure class="fig geo-fig">${t.bild}</figure>`;
    switch (t.art) {
      case "gitter": h += gitterHtml(t, R, probe, fertig, loes); break;
      case "koord": h += koordHtml(t, R, probe, fertig, loes); break;
      case "selbst": h += selbstHtml(t, R, probe, fertig); break;
      case "wahl": case "wahr": {
        const opts = t.art === "wahr" ? [[true, "Stimmt"], [false, "Stimmt nicht"]] : t.optionen.map((o) => [o, o]);
        h += `<div class="optionen${t.lang || opts.some((o) => String(o[1]).length > 28) ? " lang" : ""}${t.art === "wahr" ? " zwei" : ""}">` + opts.map(([wert, text], i) => {
          let cls = "option";
          if (probe && R.antwort === wert) cls += " gewaehlt";
          if (!probe && R.falsch.includes(wert)) cls += " falsch";
          if (fertig && wert === t.loesung) cls += " richtig";
          const aus = !probe && (fertig || R.falsch.includes(wert));
          return `<button class="${cls}" data-act="waehle" data-arg="${i}" ${aus ? "disabled" : ""}>${esc(text)}</button>`;
        }).join("") + `</div>`;
        break;
      }
      case "mehr":
        h += `<div class="optionen mehr">` + t.optionen.map((o, i) => {
          const an = (loes ? t.loesung : R.antwort).includes(o);
          let cls = "option" + (an ? " gewaehlt" : "");
          if (!probe && R.falsch.includes(o) && !fertig) cls += " falsch";
          if (fertig && t.loesung.includes(o)) cls += " richtig";
          return `<button class="${cls}" data-act="mehr" data-arg="${i}" aria-pressed="${an}" ${fertig ? "disabled" : ""}>${an ? "☑" : "☐"} ${esc(o)}</button>`;
        }).join("") + `</div>`;
        if (!fertig) h += pruefKnopf(probe, R.antwort.length > 0);
        break;
      case "reihe": {
        const plaetze = loes ? t.loesung : R.antwort;
        const benutzt = plaetze.filter(Boolean);
        if (!fertig) h += `<p class="leise klein">Tippe die Kärtchen der Reihe nach an. Antippen oben legt eines zurück.</p>`;
        h += `<ol class="reihe-plaetze">` + plaetze.map((x, i) => `<li><button class="platz${x ? " voll" : ""}${fertig ? " richtig" : ""}" data-act="reihe-raus" data-arg="${i}" ${fertig || !x ? "disabled" : ""}>${x ? esc(x) : "…"}</button></li>`).join("") + `</ol>`;
        if (!fertig) h += `<div class="optionen lang">` + t.items.map((x, i) => (benutzt.includes(x) ? "" : `<button class="option" data-act="reihe-rein" data-arg="${i}">${esc(x)}</button>`)).join("") + `</div>` + pruefKnopf(probe, plaetze.every(Boolean));
        break;
      }
      case "paare": {
        const ant = loes ? t.loesung : R.antwort;
        const farbe = (l) => t.links.indexOf(l);
        const rechtsVon = {}; for (const l of Object.keys(ant)) rechtsVon[ant[l]] = l;
        h += `<div class="paare"><div class="spalte">` + t.links.map((l) => {
          const g = ant[l] != null; const sel = R.wahl && R.wahl.seite === "l" && R.wahl.wert === l;
          return `<button class="option paar${g ? " paar-" + farbe(l) : ""}${sel ? " gewaehlt" : ""}${fertig ? " richtig" : ""}" data-act="paar-l" data-arg="${t.links.indexOf(l)}" ${fertig ? "disabled" : ""}>${g ? `<b class="nr">${farbe(l) + 1}</b>` : ""}${esc(l)}</button>`;
        }).join("") + `</div><div class="spalte">` + t.rechts.map((r, i) => {
          const l = rechtsVon[r]; const g = l != null; const sel = R.wahl && R.wahl.seite === "r" && R.wahl.wert === r;
          return `<button class="option paar${g ? " paar-" + farbe(l) : ""}${sel ? " gewaehlt" : ""}${fertig ? " richtig" : ""}" data-act="paar-r" data-arg="${i}" ${fertig ? "disabled" : ""}>${g ? `<b class="nr">${farbe(l) + 1}</b>` : ""}${esc(r)}</button>`;
        }).join("") + `</div></div>`;
        if (!fertig) h += `<p class="leise klein">Tippe links ein Wort an und dann rechts das passende.</p>` + pruefKnopf(probe, Object.keys(R.antwort).length === t.links.length);
        break;
      }
      case "luecke": {
        const ant = loes ? t.loesung : R.antwort;
        let gi = 0;
        h += `<p class="lueckentext">` + t.teile.map((x) => {
          if (x !== null) return esc(x);
          const i = gi++; const w = ant[i];
          const sel = !fertig && R.wahl === i;
          return `<button class="luecke${w ? " voll" : ""}${sel ? " gewaehlt" : ""}${fertig ? " richtig" : ""}" data-act="luecke" data-arg="${i}" ${fertig ? "disabled" : ""}>${w ? esc(w) : "______"}</button>`;
        }).join("") + `</p>`;
        if (!fertig) {
          const rest = t.bank.slice(); for (const w of R.antwort) if (w) { const j = rest.indexOf(w); if (j >= 0) rest.splice(j, 1); }
          h += `<div class="wortbank">` + t.bank.map((w, i) => `<button class="option wort" data-act="wort" data-arg="${i}" ${rest.includes(w) ? "" : "disabled"}>${esc(w)}</button>`).join("") + `</div>` + pruefKnopf(probe, R.antwort.every(Boolean));
          // gleiche Wörter: nur so viele sperren, wie benutzt sind
        }
        break;
      }
      case "schreiben": case "zahl":
        h += `<form class="schreib" data-act-submit="1" onsubmit="return false">
          <input id="eingabe" class="eingabe${loes ? " loesung" : ""}" ${t.art === "zahl" ? 'inputmode="decimal"' : t.sprache === "en" ? 'autocapitalize="none" lang="en"' : 'autocapitalize="sentences"'} autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done" value="${esc(loes ? t.loesung : R.antwort)}" ${fertig ? "disabled" : ""} aria-label="Deine Antwort">
          ${t.einheit ? `<span class="einheit">${esc(t.einheit)}</span>` : ""}</form>`;
        if (!fertig) h += pruefKnopf(probe, true);
        if (fertig && t.art === "schreiben" && R.status === "richtig" && !R.exakt) h += `<p class="schreibweise">Richtig! So schreibt man es: <b>${esc(t.loesung)}</b>${vergleich(R.antwort, t.loesung)}</p>`;
        break;
      case "tippen":
        if (probe) h += pruefKnopf(probe, R.antwort !== "");
        break;
      // ----- Mathe -----
      case "division": h += werkstattHtml(t, R, fertig); break;
      case "ergebnis": {
        const ant = loes ? { q: t.loesung.q, r: t.loesung.r || "" } : R.antwort || {};
        const feld = (id, wert) => `<input id="${id}" class="eingabe zahlfeld${loes ? " loesung" : ""}" inputmode="numeric" pattern="[0-9]*" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done" value="${esc(wert)}" ${fertig ? "disabled" : ""}`;
        h += `<form class="ergebnis-felder" onsubmit="return false"><label>Ergebnis ${feld("eingabe", ant.q == null ? "" : ant.q)} aria-label="Ergebnis"></label><label>Rest ${feld("eingabe-rest", ant.r == null ? "" : ant.r)} aria-label="Rest" placeholder="kein Rest"></label></form>`;
        if (!fertig) h += `<p class="leise klein">Bleibt nichts übrig, lass «Rest» leer.</p>` + pruefKnopf(probe, true);
        break;
      }
      case "detektiv": {
        const zs = {};
        for (const id of t.zeilen) { let c = ""; if (probe && R.antwort === id) c = "gewaehlt"; if (!probe && R.falsch.includes(id)) c = "falsch"; if (fertig && id === t.loesung) c = "richtig"; zs[id] = c; }
        h += `<div class="detektiv-blatt">${rechnungHtml(t.layout, { zeilen: zs, zeilenAktiv: probe || !fertig })}</div>`;
        if (probe) h += pruefKnopf(probe, R.antwort !== "");
        break;
      }
    }
    return h;
  }
  // ---------- Zeichnen im Gitter, Koordinaten, Papier ----------
  function papierHtml(t) {
    return `<section class="papier"><div class="papier-kopf">✏️ ${esc(["Heft oder Blatt", t.schreibt ? "Füller" : "Bleistift"].concat(t.papier.material).join(", "))}</div><ol>${t.papier.schritte.map((x) => `<li>${esc(x)}</li>`).join("")}</ol></section>${t.art !== "selbst" ? `<p class="papier-frage">${esc(t.frage)}</p>` : ""}`;
  }
  // Über der Zeichnung liegt ein durchsichtiger Knopf: Safari auf älteren iPads (iOS 12) löst auf einem bloßen SVG keinen Klick aus.
  function gitterHtml(t, R, probe, fertig, loes) {
    const ant = R.antwort, offen = t.schritte.findIndex((_, i) => !ant[i]), voll = offen < 0, n = t.schritte.length;
    let h = `<figure class="fig geo-fig gitter-fig${fertig ? "" : " aktiv"}">${L.FIG.gitterSvg(t, ant, { loesung: loes, gut: fertig && !loes })}${fertig ? "" : `<button type="button" class="gitter-tipp" data-act="gitter" aria-label="Zeichenfeld: auf einen Gitterpunkt tippen"></button>`}</figure>`;
    if (fertig) return h;
    const name = voll ? "" : t.schritte[offen].name;
    h += `<p class="gitter-info" role="status">${voll ? "Passt alles? Dann prüfen. Zum Ändern tippst du einen Punkt noch einmal an." : name ? `Tippe auf das Gitter: <b>${esc(name)}</b>${n > 1 ? ` (${offen + 1} von ${n})` : ""}` : n > 1 ? `Tippe Punkt ${offen + 1} von ${n} an.` : "Tippe einen Punkt an."}</p>`;
    return h + pruefKnopf(probe, voll);
  }
  function koordHtml(t, R, probe, fertig, loes) {
    const a = loes ? { x: t.loesung[0], y: t.loesung[1] } : R.antwort || {};
    const feld = (id, wert, wort) => `<input id="${id}" class="eingabe zahlfeld${loes ? " loesung" : ""}" inputmode="numeric" pattern="[0-9]*" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done" value="${esc(wert == null ? "" : wert)}" ${fertig ? "disabled" : ""} aria-label="${wort}">`;
    return `<form class="koord-felder" onsubmit="return false"><b>${esc(t.name)} (</b>${feld("eingabe", a.x, "x-Koordinate")}<b>|</b>${feld("eingabe-y", a.y, "y-Koordinate")}<b>)</b></form>` + (fertig ? "" : pruefKnopf(probe, true));
  }
  const koordLesen = () => { const x = document.getElementById("eingabe"), y = document.getElementById("eingabe-y"); return { x: x ? x.value : "", y: y ? y.value : "" }; };
  // Selbst-Check: erst zeichnen, dann Lösungsbild und Prüfliste. «Alles passt» geht erst, wenn jeder Punkt abgehakt ist.
  function pruefliste(t, haken, act) {
    return `${t.schreibt ? `<div class="muster"><b>So kann die Antwort klingen:</b><p>${esc(t.muster)}</p></div><p><b>Was steht auch bei dir? Hake ehrlich ab. Andere Wörter sind in Ordnung.</b></p>` : `<figure class="fig geo-fig">${t.loesungBild}</figure><p class="leise klein">So kann es aussehen (verkleinert). Deine Zeichnung darf anders liegen.</p>`}
      <div class="pruefliste">${t.liste.map((x, i) => `<button class="haken${haken[i] ? " an" : ""}" data-act="${act}" data-arg="${i}" aria-pressed="${!!haken[i]}"><span>${haken[i] ? "✓" : ""}</span>${esc(x)}</button>`).join("")}</div>`;
  }
  // Erklär-Aufgabe: alles Wichtige drin, mindestens die Hälfte oder weniger
  const selbstWert = (n, von) => (n >= von ? "ja" : n * 2 >= von ? "fast" : "nein");
  function selbstHtml(t, R, probe, fertig) {
    if (fertig) return "";
    const tat = t.schreibt ? "Fertig geschrieben" : "Fertig gezeichnet";
    if (probe) return pruefKnopf(true, true).replace(">Weiter<", ">" + tat + "<");
    if (!R.aufgedeckt) return `<div class="knopfzeile"><button class="btn haupt" data-act="selbst-zeigen">${tat}, Lösung ansehen</button></div>`;
    const alle = t.liste.every((_, i) => R.haken[i]);
    if (t.schreibt) { const n = t.liste.filter((_, i) => R.haken[i]).length; return `${pruefliste(t, R.haken, "haken")}<div class="knopfzeile"><button class="btn haupt" data-act="selbst" data-arg="${selbstWert(n, t.liste.length)}">Fertig verglichen: ${n} von ${t.liste.length}</button></div>`; }
    return `${pruefliste(t, R.haken, "haken")}<p><b>${t.papier && t.papier.material.includes("Geodreieck") ? "Prüf ehrlich mit dem Geodreieck:" : "Prüf ehrlich:"}</b></p><div class="knopfzeile"><button class="btn haupt" data-act="selbst" data-arg="ja" ${alle ? "" : "disabled"}>Alles passt genau</button><button class="btn" data-act="selbst" data-arg="fast">Kleine Abweichung</button><button class="btn leise-btn" data-act="selbst" data-arg="nein">Übe ich noch mal</button></div>`;
  }
  // Buchstabenvergleich: Buchstaben, die anders waren, werden unterstrichen
  function vergleich(ein, ziel) {
    const a = String(ein || "").trim().replace(/^(der|die|das) /i, "");
    const z = String(ziel).replace(/^(der|die|das) /i, "");
    if (!a || a === z) return "";
    let out = ""; for (let i = 0; i < z.length; i++) out += a[i] === z[i] ? esc(z[i]) : `<u>${esc(z[i])}</u>`;
    return `<br><span class="leise">Du hast geschrieben: ${esc(a)}</span><br><span class="vergleich">${out}</span>`;
  }
  const pruefKnopf = (probe, an) => `<div class="knopfzeile"><button class="btn haupt" data-act="${probe ? "probe-weiter" : "pruefen"}" ${an ? "" : "disabled"}>${probe ? "Weiter" : "Prüfen"}</button>${probe ? `<button class="btn leise-btn" data-act="probe-skip">Überspringen</button>` : ""}</div>`;

  function loesungKasten(t) {
    let l = "";
    switch (t.art) {
      case "wahl": case "schreiben": l = `Richtig ist: <b>${esc(t.loesung)}</b>`; break;
      case "zahl": l = `Richtig ist: <b>${esc(t.loesung)}${t.einheit ? " " + esc(t.einheit) : ""}</b>`; break;
      case "wahr": l = `Richtig ist: <b>${t.loesung ? "Stimmt" : "Stimmt nicht"}</b>`; break;
      case "tippen": l = `Hier ist es, grün markiert.`; break;
      case "ergebnis": case "division": l = `Richtig ist: <b>${esc(L.divText(t.div.a, t.div.b))} = ${esc(L.ergebnisText(t.loesung.q, t.loesung.r))}</b>`; break;
      case "koord": l = `Richtig ist: <b>${esc(t.name)}(${t.loesung[0]}|${t.loesung[1]})</b>`; break;
      case "gitter": l = `Die Lösung ist grün eingezeichnet.`; break;
      case "detektiv": l = `Der Fehler steckt in der grün markierten Zeile.`; break;
      default: l = "";
    }
    return l;
  }

  function runde() {
    const R = ui.runde, t = R.task;
    const st = L.teilStand(S, rf().id, t.teil);
    const warum = t.warum && (R.versuche > 0 || st.n <= 2) ? `<p class="warum">🐶 ${esc(t.warum)}</p>` : "";
    const hoeren = t.englisch ? `<p><button class="btn" data-act="sag-en" data-arg="${esc(t.englisch)}">🔊 So spricht man «${esc(t.englisch)}»</button></p>` : "";
    let unten = "";
    const verw = R.verwechslung ? `<p class="verwechslung">🔀 ${esc(R.verwechslung)}</p>` : "";
    // Aufgaben zum Antippen kann man auch erraten. Wer das ehrlich sagt, bekommt die Erklärung und morgen eine neue Chance.
    const ratbar = R.status === "richtig" && R.versuche === 0 && !R.tippOffen && (t.art === "wahl" || t.art === "wahr") && !(R.specs[R.i] || {}).nochmal;
    const geraten = !ratbar ? "" : R.geraten ? `<p class="leise">Gut, dass du ehrlich bist. Wir fragen bald noch mal nach.</p>${t.merk ? `<p class="merk">🧠 Merkhilfe: ${esc(t.merk)}</p>` : ""}` : `<button class="tipp-knopf" data-act="geraten">🎲 Das war geraten</button>`;
    if (R.status === "tipp") {
      unten = `<div class="rueck tipp" role="status"><b>${esc(R.text)}</b>${R.hinweis ? `<p>${esc(R.hinweis)}</p>` : ""}${verw}<p>💡 ${esc(t.tipp)}</p>${t.art === "mehr" && R.fehlt ? `<p>Es fehlt noch etwas.</p>` : ""}</div>`;
    } else if (R.status === "richtig") {
      const mathe = t.art === "division" || t.art === "ergebnis" || t.neueZahlen;
      const stempel = R.perfekt ? `<span class="stempel">Perfekt</span>` : "";
      const boss = R.bossBonus ? `<p class="boss-bonus">Boss besiegt! +${L.LOHN.bossMuenzen * faktor(rf())} Extra-Münzen und ${L.LOHN.punkteBoss * faktor(rf())} XP</p>` : "";
      unten = `<div class="rueck gut" role="status">${stempel}<b>${esc(R.lob)}</b>${(R.versuche > 0 || mathe || R.geraten) && t.erklaerung ? `<p>${esc(t.erklaerung)}</p>` : ""}${boss}${hoeren}${warum}<button class="btn haupt" data-act="weiter" autofocus>Weiter</button>${geraten}</div>`;
    } else if (R.status === "loesung") {
      unten = `<div class="rueck loesung" role="status"><b>${esc(R.text)}</b>${loesungKasten(t) ? `<p>${loesungKasten(t)}${t.art === "schreiben" && R.antwort ? vergleich(R.antwort, t.loesung) : ""}</p>` : ""}${verw}${hoeren}${t.erklaerung && t.erklaerung !== "Richtig ist: " + t.loesung + (t.einheit ? " " + t.einheit : "") ? `<p>${esc(t.erklaerung)}</p>` : ""}${t.art === "ergebnis" ? `<div class="loesungs-rechnung">${rechnungHtml(divLayout(t))}</div>` : ""}${t.merk ? `<p class="merk">🧠 Merkhilfe: ${esc(t.merk)}</p>` : ""}${warum}<p class="leise klein">${t.art === "selbst" ? "So eine Aufgabe kommt bald wieder." : t.neueZahlen ? "Gleich kommt so eine Aufgabe noch einmal, mit neuen Zahlen." : "Diese Aufgabe kommt gleich noch einmal."}</p><button class="btn haupt" data-act="weiter">Verstanden, weiter</button></div>`;
    } else if (R.status === "offen" && t.tipp && t.art !== "wahr" && !(t.art === "division" && t.stufe === 0)) {
      unten = `<button class="tipp-knopf" data-act="tipp-zeigen">${R.tippOffen ? "💡 " + esc(t.tipp) : "💡 Ich brauche einen Tipp"}</button>`;
    }
    if (t.papier && R.status === "offen" && !R.aufgedeckt) unten += `<button class="tipp-knopf" data-act="papier-spaeter">📒 Gerade kein Heft da? Andere Aufgabe nehmen</button>`;
    return `${rundeKopf()}<main class="aufgabe art-${t.art}">${aufgabeHtml(t, R, false)}${unten}</main>`;
  }

  // Wozu diese Etappe gut ist (sie will wissen, warum)
  const ETAPPE_SINN = {
    wdh: "Auffrischen, kurz bevor du es vergisst. Genau dann merkt es sich dein Gehirn am besten.",
    festigen: "Das Neue von eben noch einmal, jetzt etwas kniffliger. So bleibt es hängen.",
  };
  function etappeStart() {
    const R = ui.runde, e = R.etappen[R.nr];
    const titel = R.etappen.length > 1 ? `Etappe ${R.nr + 1} von ${R.etappen.length}` : (R.titel || "Runde");
    return `${kopf("", true)}<main class="mitte">
      ${(() => { const ef = fachById(e.fach) || fach(); return `<h1>${esc(titel)}</h1><p class="untertitel">${FAECHER.length > 1 ? esc(ef.icon + " " + (ef.kurz || ef.name)) + ": " : ""}${esc(e.titel)}${e.themen ? ": " + esc(e.themen.map((id) => themaName(ef, id)).join(", ")) : ""}</p>
      ${e.themen && e.themen.length === 1 && e.art === "neu" ? warumBox(ef.themen.find((t) => t.id === e.themen[0])) : (() => { const fk = fakt(ef, e.themen, R.nr + L.tageBis("2026-01-01", heute())); return fk ? `<p class="fakt"><b>Fun Fact:</b> ${esc(fk)}</p>` : ""; })()}`; })()}
      ${ETAPPE_SINN[e.art] ? `<p class="untertitel">${ETAPPE_SINN[e.art]}</p>` : ""}
      <p class="leise">${e.n || S.einst.etappe} Aufgaben. ${e.art !== "kiste" ? `Mit ${L.tokenNoetig(e.n || S.einst.etappe)} auf Anhieb richtig gibt es einen Token.` : ""}</p>
      ${faktor(fachById(e.fach) || fach()) > 1 ? `<p class="bonus-band">✨ Klausur-Bonus: doppelte Münzen und doppelte XP</p>` : ""}
      ${(() => {
        const ef = fachById(e.fach) || fach();
        const th = e.themen && e.themen.length === 1 ? ef.themen.find((x) => x.id === e.themen[0]) : null;
        if (!th || !th.erklaerung) return `<button class="btn haupt gross" data-act="etappe-los">Start</button>`;
        const neu = !S.gesehen[erklKey(ef, th)];
        const erkl = `<button class="btn${neu ? " haupt" : ""} gross" data-act="erkl" data-arg="${esc(ef.id + ":" + th.id)}">📺 So geht's${neu ? ": erst erklären lassen" : ""}</button>`;
        const los = `<button class="btn${neu ? "" : " haupt"} gross" data-act="etappe-los">${neu ? "Gleich loslegen" : "Start"}</button>`;
        return neu ? erkl + los : los + erkl;
      })()}</main>`;
  }
  function etappeEnde() {
    const R = ui.runde;
    const b = R.belohnung || {};
    const sterne = b.quote >= 0.8 ? 3 : b.quote >= 0.5 ? 2 : 1;
    return `${kopf()}<main class="mitte">
      <h1>Etappe geschafft</h1>
      <div class="sterne" aria-label="${sterne} Sterne">${"★".repeat(sterne)}<span>${"★".repeat(3 - sterne)}</span></div>
      <p>${b.ersteRichtig} von ${b.anzahl} auf Anhieb richtig.</p>
      ${belohnungHtml(b)}
      ${b.tokens ? "" : `<p class="regel">Für einen Token brauchst du ${b.noetig} von ${b.anzahl} auf Anhieb. In der nächsten Etappe klappt's.</p>`}
      ${S.einst.pause ? `<button class="btn haupt gross" data-act="bewegung">Weiter zur Pause</button>` : `<button class="btn haupt gross" data-act="naechste-etappe">Nächste Etappe</button>`}
      <button class="btn leise-btn" data-act="heim">Für heute aufhören</button></main>`;
  }
  let pauseTimer = null;
  function bewegung() {
    const sek = TEST.pauseMs != null ? TEST.pauseMs / 1000 : S.einst.pauseSek;
    return `${kopf("Pause")}<main class="mitte pause">
      <div class="pause-uhr" style="--dauer:${sek}s"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44"/><circle class="lauf" cx="50" cy="50" r="44"/></svg><span id="pause-rest">${Math.ceil(sek)}</span></div>
      <h1>Kurz bewegen</h1><p class="bewegung">${esc(ui.bewegung)}</p>
      <button id="pause-weiter" class="btn haupt gross" data-act="naechste-etappe" disabled>Weiter</button></main>`;
  }
  function starteBewegung() {
    ui.ansicht = "bewegung"; ui.bewegung = pick(BEWEGUNG); render();
    const ms = TEST.pauseMs != null ? TEST.pauseMs : S.einst.pauseSek * 1000;
    const ende = Date.now() + ms;
    clearInterval(pauseTimer);
    pauseTimer = setInterval(() => {
      const rest = Math.max(0, ende - Date.now());
      const el = document.getElementById("pause-rest"); if (el) el.textContent = Math.ceil(rest / 1000);
      if (rest <= 0) { clearInterval(pauseTimer); const b = document.getElementById("pause-weiter"); if (b) b.disabled = false; ton(7); }
    }, 200);
  }
  function rundeEnde(mission) {
    const T = tagLesen(), R = ui.runde || {}, b = R.belohnung;
    return `${kopf()}<main class="mitte">
      <h1>${mission ? "Mission geschafft" : "Runde geschafft"}</h1>
      ${b ? `<p>${b.ersteRichtig} von ${b.anzahl} auf Anhieb richtig.</p>` : ""}
      ${belohnungHtml(b)}
      ${mission ? `<p class="leise">Heute ${T.richtig} Aufgaben richtig. Die Mission bringt einen Token extra.</p>` : ""}
      ${b && b.freund ? (() => { const f = L.freund(b.freund.id); return `<div class="freund-herz"><span class="freund-mini">${TIER.freundSvg(f, { mood: "jubel" })}</span><div><b>${b.freund.herzen === 5 ? `Ihr seid beste Freunde! ${esc(f.name)} bringt dir ${b.freund.geschenk} Münzen mit.` : `${esc(f.name)} freut sich: Freundschaft wächst!`}</b>${herzen(b.freund.herzen)}</div></div>`; })() : ""}
      ${b && b.freispiel ? `<p class="freispiel-text">Zusatzaufgabe geschafft! Du darfst sofort spielen.</p><button class="btn haupt gross" data-act="spielhalle">🎮 Jetzt spielen</button>` : b && istZusatz(R) ? `<p class="regel">Für ein Freispiel brauchst du mindestens die Hälfte auf Anhieb richtig. Probier's gleich noch mal!</p>` : ""}
      ${rueckblick(R)}
      ${mission ? erklaerFrage(R) : ""}
      ${campWeiter(R, mission)}
      ${S.tokens && !(b && b.freispiel) ? `<button class="btn${campWeiter(R, mission) ? "" : " haupt gross"}" data-act="spielhalle">Zur Spielhalle</button>` : ""}
      <button class="btn${S.tokens || (b && b.freispiel) ? "" : " haupt gross"}" data-act="tier">Zu ${esc(tierName())}</button>
      <button class="btn leise-btn" data-act="heim">Zur Startseite</button></main>`;
  }

  // Rückblick: Was heute besser wurde, was wiederkommt, und eine Frage zum Weitererklären
  function teilText(f, id) {
    const t = L.teilById(f, id); if (!t) return "";
    const k = t.karte, m = merkPaar(f, k), kurz = (x) => (x.length > 70 ? x.slice(0, 69).replace(/\s+\S*$/, "") + " …" : x);
    if (m) return `${m.zahl} = ${m.bild}`;
    if (k.typ === "vokabel") return kurz(`${k.en} = ${k.de}`);
    if (k.typ === "frage" || k.typ === "zahl") return kurz(`${k.frage} ${k.antwort}${k.einheit ? " " + k.einheit : ""}`);
    if (k.typ === "wahr") return kurz(k.wahr ? k.satz : k.korrektur || k.satz);
    return kurz(t.name);
  }
  function rueckblick(R) {
    const log = R.log || []; if (!log.length) return "";
    const wackel = new Set(log.filter((x) => !x.ok).map((x) => x.fach + "|" + x.teil)), schon = new Set();
    const liste = (wahl) => log.filter(wahl).map((x) => teilText(fachById(x.fach), x.teil)).filter((x) => x && !schon.has(x) && schon.add(x));
    const gut = liste((x) => x.besser && x.ok && !wackel.has(x.fach + "|" + x.teil)), offen = liste((x) => wackel.has(x.fach + "|" + x.teil));
    // Drei Beispiele, über die ganze Mission verteilt (nicht nur aus dem Aufwärmen)
    const auswahl = (l) => (l.length <= 3 ? l : [l[0], l[Math.floor(l.length / 2)], l[l.length - 1]]);
    const ul = (l) => `<ul>${auswahl(l).map((x) => `<li>${esc(x)}</li>`).join("")}${l.length > 3 ? `<li class="leise">und ${l.length - 3} mehr</li>` : ""}</ul>`;
    if (!gut.length && !offen.length) return "";
    return `<section class="rueckblick">${gut.length ? `<div><h2>💪 Das kannst du jetzt besser</h2>${ul(gut)}</div>` : ""}${offen.length ? `<div><h2>🔁 Das kommt bald wieder</h2>${ul(offen)}</div>` : ""}</section>`;
  }
  // Wer etwas erklärt, merkt es sich besser: eine Warum-Frage aus einem Thema dieser Mission
  function erklaerFrage(R) {
    const log = R.log || [];
    for (let i = log.length - 1; i >= 0; i--) {
      const f = fachById(log[i].fach), t = f && L.teilById(f, log[i].teil), th = t && f.themen.find((x) => x.id === t.thema);
      if (th && th.warum) return `<p class="fakt"><b>Erklär es heute jemandem:</b> ${esc(th.warum.frage)}</p>`;
    }
    return "";
  }

  // Nach einem Training im Camp: gleich weiter zum Prüfungs-Check, sonst zurück zur Übersicht
  function campWeiter(R, mission) {
    const c = campAktiv(rf()) || camps()[0]; if (!c) return "";
    if (!mission && R.station && rf() === c.f) return `<button class="btn haupt gross" data-act="check-los" data-arg="${esc(R.station)}">🎯 Jetzt der Prüfungs-Check</button><button class="btn" data-act="camp">Zum Klausur-Camp</button>`;
    return mission ? `<button class="btn haupt gross" data-act="camp" data-arg="${esc(c.f.id)}">Weiter im Klausur-Camp ${esc(c.f.kurz || c.f.name)}</button>` : "";
  }

  // ================= Frei üben, Lernkarten =================
  function themen() {
    const f = fach();
    const karte = (th) => {
        const b = L.bereitschaft(S, f, th.id);
        const teile = L.fachTeile(f).filter((t) => t.thema === th.id);
        const sterne = teile.reduce((a, t) => a + L.teilStand(S, f.id, t.id).sterne, 0);
        return `<button class="thema-karte${th.bonus ? " zusatz-thema" : ""}" data-act="thema" data-arg="${esc(th.id)}"><span class="icon">${esc(th.icon || "📘")}</span><span class="name">${esc(th.name)}</span><span class="balken"><i style="width:${b}%"></i></span><span class="leise">★ ${sterne} von ${teile.length * 3}</span></button>`;
      };
    const zusatz = f.themen.filter((th) => th.bonus);
    return `${kopf("Frei üben", true)}<main class="liste">
      ${zusatz.length && ui.zusatz ? `<h2 id="zusatz">🎁 Zusatzaufgaben</h2><p class="leise">Schaffst du eine Runde mit mindestens der Hälfte auf Anhieb, gibt es sofort ein Freispiel.</p>${zusatz.map(karte).join("")}<h2>Alle Themen</h2>` : ""}
      ${f.themen.filter((th) => !(ui.zusatz && th.bonus)).map((th) => {
        const b = L.bereitschaft(S, f, th.id);
        const teile = L.fachTeile(f).filter((t) => t.thema === th.id);
        const sterne = teile.reduce((a, t) => a + L.teilStand(S, f.id, t.id).sterne, 0);
        return `<button class="thema-karte" data-act="thema" data-arg="${esc(th.id)}"><span class="icon">${esc(th.icon || "📘")}</span><span class="name">${esc(th.name)}</span><span class="balken"><i style="width:${b}%"></i></span><span class="leise">★ ${sterne} von ${teile.length * 3}</span></button>`;
      }).join("")}
      <button class="btn haupt" data-act="thema" data-arg="">Alles gemischt</button></main>`;
  }
  const vokTabelle = (vok) => `<div class="lernkarte"><table class="vokabeln"><thead><tr><th>Englisch</th><th>Deutsch</th></tr></thead><tbody>${vok.map((k) => `<tr><td lang="en"><b>${esc(k.en)}</b>${(k.auchEn || []).length ? ` <span class="leise">(${esc(k.auchEn.join(", "))})</span>` : ""}</td><td>${esc(k.de)}</td><td><button class="vorlesen klein" data-act="sag-en" data-arg="${esc(k.en)}" aria-label="${esc(k.en)} anhören">🔊</button></td></tr>`).join("")}</tbody></table></div>`;
  // Eine Karte zum Nachlesen (Lernkarten und «Neu für dich»)
  function lernkarte(f, k) {
    switch (k.typ) {
      case "begriff": return `<div class="lernkarte"><b>${esc(k.begriff)}</b><p>${esc(k.bedeutung)}</p>${k.merk ? `<p class="merk">🧠 ${esc(k.merk)}</p>` : ""}<button class="vorlesen klein" data-act="sag" data-arg="${esc(k.begriff + ". " + k.bedeutung)}">🔊</button></div>`;
      case "frage": return `<div class="lernkarte"><p>${esc(k.frage)}</p><b>${esc(k.antwort)}</b>${k.merk ? `<p class="merk">🧠 ${esc(k.merk)}</p>` : ""}</div>`;
      case "zahl": return `<div class="lernkarte"><p>${esc(k.frage)}</p><b>${esc(k.antwort)}${k.einheit ? " " + esc(k.einheit) : ""}</b></div>`;
      case "wahr": return k.wahr ? `<div class="lernkarte"><p>✔ ${esc(k.satz)}</p></div>` : `<div class="lernkarte"><p>✔ ${esc(k.korrektur)}</p></div>`;
      case "paare": {
        const gr = {}; k.paare.forEach(([a, b]) => (gr[b] = gr[b] || []).push(a));
        return `<div class="lernkarte"><b>${esc(k.titel || "")}</b><ul>${Object.keys(gr).map((g) => `<li><b>${esc(g)}:</b> ${esc(gr[g].join(", "))}</li>`).join("")}</ul>${k.merk ? `<p class="merk">🧠 ${esc(k.merk)}</p>` : ""}</div>`;
      }
      case "gruppen": return `<div class="lernkarte"><ul>${Object.keys(k.gruppen).map((g) => `<li><b>${esc(g)}:</b> ${esc(k.gruppen[g].join(", "))}</li>`).join("")}</ul></div>`;
      case "reihe": return `<div class="lernkarte"><b>${esc(k.titel || "")}</b><ol>${k.schritte.map((s) => `<li>${esc(s)}</li>`).join("")}</ol></div>`;
      case "luecke": return `<div class="lernkarte"><p>${esc(k.text).replace(/\{([^}]+)\}/g, "<b>$1</b>")}</p></div>`;
      case "teilen": { const t = L.makeTask(f, k.id, "teilen-ergebnis", 7); return `<div class="lernkarte"><b>${esc(k.titel)}</b><p class="leise">Beispiel</p><div class="karten-rechnung">${rechnungHtml(divLayout(t))}</div><p>${esc(t.erklaerung)}</p></div>`; }
      case "detektiv": { const t = L.makeTask(f, k.id, "detektiv", 7); const zs = {}; t.zeilen.forEach((id) => { zs[id] = id === t.loesung ? "richtig" : ""; }); return `<div class="lernkarte"><b>${esc(k.titel)}</b><p class="leise">Beispiel-Fall: Der Fehler ist grün markiert.</p><div class="karten-rechnung">${rechnungHtml(t.layout, { zeilen: zs, zeilenAktiv: false })}</div><p>${esc(t.erklaerung)}</p></div>`; }
      case "linie": case "lage": case "welche": case "abstand": { const t = L.makeTask(f, k.id, L.modi(k)[0], 7); return `<div class="lernkarte"><b>${esc(k.titel)}</b><p class="leise">Beispiel: ${esc(t.frage)}</p><figure class="fig geo-fig">${t.bild}</figure><p>${esc(t.erklaerung)}</p></div>`; }
      case "papier": { const t = L.makeTask(f, k.id, "papier", 7); return `<div class="lernkarte"><b>${esc(k.titel)}</b><p class="leise">Beispiel</p><ol>${t.papier.schritte.map((x) => `<li>${esc(x)}</li>`).join("")}</ol><figure class="fig geo-fig">${t.loesungBild}</figure><p>${esc(t.erklaerung)}</p></div>`; }
      case "ueberschlag": case "umkehr": case "kopf": case "sach": case "passt": { const t = L.makeTask(f, k.id, L.modi(k)[0], 7); return `<div class="lernkarte"><b>${esc(k.titel)}</b><p class="leise">Beispiel</p><p>${esc((k.typ === "sach" ? [t.text, t.frage] : [t.frage, t.text]).filter(Boolean).join(" "))}</p><p>${esc(t.erklaerung)}</p></div>`; }
      case "bild": return `<div class="lernkarte bildkarte"><b>${esc(k.titel || "")}</b><figure class="fig"><svg viewBox="${esc(k.viewBox)}">${k.svg}${k.marken.map((m) => `<g class="marke markiert"><circle cx="${m.x}" cy="${m.y}" r="13"/><text x="${m.x}" y="${m.y + 5}" text-anchor="middle">${m.nr}</text></g>`).join("")}</svg></figure><ol class="legende">${k.marken.slice().sort((a, b) => a.nr - b.nr).map((m) => `<li value="${m.nr}">${esc(m.begriff)}</li>`).join("")}</ol>${k.merk ? `<p class="merk">🧠 ${esc(k.merk)}</p>` : ""}</div>`;
    }
    if (L.FIG && L.FIG.MODI[k.typ]) {
      const t = L.makeTask(f, k.id, L.modi(k)[0], 7), bild = t.loesungBild || (t.art === "gitter" ? L.FIG.gitterSvg(t, null, { loesung: true }) : t.bild);
      return `<div class="lernkarte"><b>${esc(k.titel)}</b><p class="leise">Beispiel: ${esc([t.frage, t.text].filter(Boolean).join(" "))}</p>${bild ? `<figure class="fig geo-fig">${bild}</figure>` : ""}<p>${esc(t.erklaerung)}</p></div>`;
    }
    return "";
  }
  function karten() {
    const f = fach();
    const th = f.themen.find((x) => x.id === ui.thema) || f.themen[0];
    const vok = th.karten.filter((k) => k.typ === "vokabel");
    const vokListe = vok.length ? vokTabelle(vok) : "";
    const inhalt = vokListe + th.karten.filter((k) => k.typ !== "auftrag" && k.typ !== "vokabel").map((k) => {
      const w = k.warum ? `<p class="warum">🐶 ${esc(k.warum)}</p>` : "";
      return lernkarte(f, k).replace(/<\/div>$/, w + "</div>");
    }).join("");
    return `${kopf("Lernkarten", true)}<main class="liste">
      <nav class="reiter">${f.themen.map((x) => `<button class="${x === th ? "aktiv" : ""}" data-act="karten-thema" data-arg="${esc(x.id)}">${esc(x.icon || "")} ${esc(x.name)}</button>`).join("")}</nav>
      ${warumBox(th)}
      ${th.erklaerung ? `<button class="btn haupt" data-act="erkl" data-arg="${esc(f.id + ":" + th.id)}">📺 So geht's: Erklärung ansehen</button>` : ""}
      ${(th.fakten || []).length ? `<div class="lernkarte fakten"><b>Wusstest du?</b><ul>${th.fakten.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>` : ""}
      ${inhalt}
      <button class="btn haupt" data-act="thema" data-arg="${esc(th.id)}">Dieses Thema üben</button></main>`;
  }

  // ================= Forschen & Basteln =================
  const AUFTRAG_ICON = { basteln: "🎨", forschen: "🔍", bewegen: "🏃" };
  function auftraegeSeite() {
    const f = fach();
    return `${kopf("Forschen & Basteln", true)}<main class="liste">
      <p class="leise">Echte Aufträge zum Ausprobieren, Bauen und Beobachten. Wenn du einen geschafft hast, tippe auf «Geschafft!».</p>
      ${f.themen.map((th) => {
        const a = th.karten.filter((k) => k.typ === "auftrag"); if (!a.length) return "";
        return `<h2>${esc(th.icon || "")} ${esc(th.name)}</h2>` + a.map((k) => {
          const am = S.auftraege[k.id];
          return `<article class="auftrag${am ? " erledigt" : ""}"><div class="auftrag-icon">${AUFTRAG_ICON[k.art] || "⭐"}</div><div><h3>${esc(k.titel)}</h3><p>${esc(k.text)}</p>
            ${am ? `<p class="leise">✓ Geschafft am ${new Date(am + "T12:00:00").toLocaleDateString("de-DE")}</p>` : `<button class="btn haupt" data-act="auftrag-fertig" data-arg="${esc(k.id)}">Geschafft! +${L.LOHN.auftrag} ${TIER.muenze()}</button>`}</div></article>`;
        }).join("");
      }).join("")}</main>`;
  }

  // ================= Erklärungen =================
  // Folien je Thema: Bild oder durchgerechnetes Beispiel, am Ende ein Check. Wer ihn auf Anhieb schafft, bekommt einmal XP.
  const erklKey = (f, th) => f.id + "/" + th.id;
  const hatErklaerung = (f) => f.themen.some((th) => th.erklaerung && th.erklaerung.length);
  const erklOffen = (f) => f.themen.filter((th) => th.erklaerung && !S.gesehen[erklKey(f, th)]).length;
  function erklaerungenSeite() {
    const f = fach();
    return `${kopf("So geht's", true)}<main class="liste">
      <p class="leise">Kurze Erklärungen mit Bildern und Beispielen. Am Ende wartet ein Check: Schaffst du ihn auf Anhieb, gibt es ${L.LOHN.punkteErklaerung * faktor(f)} XP und ${L.LOHN.erklaerung * faktor(f)} Münzen.</p>
      ${f.themen.filter((th) => th.erklaerung).map((th) => { const ok = S.gesehen[erklKey(f, th)]; return `<button class="thema-karte${ok ? " geschafft" : ""}" data-act="erkl" data-arg="${esc(f.id + ":" + th.id)}"><span class="icon">${esc(th.icon || "📘")}</span><span class="name">${esc(th.name)}</span><span class="leise">${ok ? "✓ Check geschafft" : th.erklaerung.length + " Folien, +" + L.LOHN.punkteErklaerung * faktor(f) + " XP"}</span></button>`; }).join("")}
    </main>`;
  }
  const checkOptionen = (th, c) => L.R(L.hash(th.id + "|check")).shuffle([c.antwort].concat(c.falsch));
  function erklaerungSeite() {
    const f = fachById(ui.fachId) || fach();
    const th = f.themen.find((x) => x.id === ui.thema) || f.themen[0];
    const folien = th.erklaerung || [{ titel: th.name, text: [] }];
    const i = Math.max(0, Math.min(folien.length - 1, ui.folie || 0)), fo = folien[i], letzte = i === folien.length - 1;
    const C = ui.check || { falsch: [], ok: false };
    const dots = folien.map((_, j) => `<i class="${j < i ? "fertig" : j === i ? "jetzt" : ""}"></i>`).join("");
    let h = `<h1>${esc(fo.titel)}</h1>`;
    if (fo.bild) h += `<figure class="fig erkl-bild">${fo.bild}</figure>`;
    if (fo.rechnung) {
      const D = L.divSchritte(fo.rechnung.a, fo.rechnung.b), ab = L.divAblauf(D);
      h += `<div class="erkl-rechnung">${rechnungHtml({ ziffern: D.ziffern, b: D.b, schritte: D.schritte, quotientText: String(D.quotient), rest: D.rest }, { ablauf: ab, pos: fo.rechnung.bis === "alles" ? ab.length : fo.rechnung.bis, eingabe: "?" })}${fo.rechnung.leiter ? leiterHtml(D.b) : ""}</div>`;
    }
    if (fo.text) h += (Array.isArray(fo.text) ? fo.text : [fo.text]).map((x) => `<p>${esc(x)}</p>`).join("");
    if (fo.check) {
      const c = fo.check;
      h += `<div class="erkl-check"><h2>${esc(c.frage)}</h2><div class="optionen">${checkOptionen(th, c).map((o, j) => `<button class="option${C.falsch.includes(o) ? " falsch" : ""}${C.ok && o === c.antwort ? " richtig" : ""}" data-act="erkl-check" data-arg="${j}" ${C.ok || C.falsch.includes(o) ? "disabled" : ""}>${esc(o)}</button>`).join("")}</div>`;
      if (C.ok) h += `<div class="rueck gut" role="status"><b>${C.xp ? "Check geschafft! +" + C.xp + " XP und +" + C.muenzen + " Münzen" : "Richtig!"}</b>${c.erklaerung ? `<p>${esc(c.erklaerung)}</p>` : ""}${!C.xp && C.falsch.length ? `<p class="leise klein">XP gibt es, wenn der Check auf Anhieb klappt. Versuch es später noch mal.</p>` : ""}</div>`;
      else if (C.falsch.length) h += `<div class="rueck tipp" role="status"><b>Noch nicht.</b><p>Blättere ruhig zurück und schau noch mal nach.</p></div>`;
      h += `</div>`;
    }
    const los = ui.zurueck && ui.zurueck.ansicht === "etappe-start" ? "Los geht's" : "Fertig";
    const nav = `<div class="knopfzeile erkl-nav">${i > 0 ? `<button class="btn" data-act="erkl-zurueck">‹ Zurück</button>` : ""}${!letzte ? `<button class="btn haupt" data-act="erkl-weiter">Weiter ›</button>` : !fo.check || C.ok ? `<button class="btn haupt" data-act="erkl-fertig">${los}</button>` : `<button class="btn leise-btn" data-act="erkl-fertig">Später</button>`}</div>`;
    return `<header class="kopf runde-kopf"><button class="zurueck" data-act="erkl-fertig" aria-label="Schließen">✕</button><div class="runde-info"><div class="runde-titel">${esc((th.icon || "") + " So geht's: " + th.name)}</div><div class="fortschritt" aria-label="Folie ${i + 1} von ${folien.length}">${dots}</div></div><button class="vorlesen" data-act="erkl-vorlesen" aria-label="Vorlesen">🔊</button></header>
      <main class="erklaerung">${h}${nav}</main>`;
  }
  function erklAktuell() { const f = fachById(ui.fachId) || fach(); const th = f.themen.find((x) => x.id === ui.thema) || f.themen[0]; return { f, th, fo: (th.erklaerung || [])[ui.folie || 0] }; }

  // ================= Probe-Arbeit =================
  // Zwei Arten: gemischte Probe (alle Fächer) und Prüfung nach Bauplan mit Punkten (Fächer mit «pruefung», Klausur-Camp).
  const hatPruefung = (f) => f.themen.some((t) => t.pruefung && t.pruefung.length);
  const offenePruefung = (f) => { const o = S.probeOffen; return o && o.fach === f.id && (o.i < o.specs.length || o.ergebnisse.some((e) => e && e.offen)) && o.specs.every((x) => L.teilById(f, x.teil)) ? o : null; };
  function probeStart() {
    const f = fach();
    if (hatPruefung(f)) {
      const specs = L.buildPruefung(f, { seed: 1 }), max = specs.reduce((a, x) => a + x.max, 0), o = offenePruefung(f), fk = faktor(f);
      return `${kopf("Probe-Klassenarbeit", true)}<main class="mitte">
        <div class="gross-tier">${TIER.tierSvg(S.tier.art, { stufe: L.stufe(S.punkte), traegt: S.traegt })}</div>
        <h1>Probe-Klassenarbeit</h1>
        <p>${specs.length} Aufgaben, ${max} Punkte, ungefähr 45 Minuten. Wie in der echten Arbeit: ohne Tipps, manches schreibst oder zeichnest du auf Papier.</p>
        <p><b>Leg bereit:</b> ${esc(["Papier"].concat(f.packliste || []).join(", "))}.</p>
        <p class="leise">Du kannst jederzeit Pause machen und später weiterschreiben. Am Ende siehst du deine Punkte, jede Lösung und was du noch üben kannst.</p>
        <p class="bonus-band">🎁 Bis zu ${(L.LOHN.probe + 20) * fk} Münzen extra und 2 Tokens ab 80 %</p>
        ${o && !o.thema ? `<button class="btn haupt gross" data-act="probe-weitermachen">Weiterschreiben (Aufgabe ${Math.min(o.i + 1, o.specs.length)} von ${o.specs.length})</button><button class="btn" data-act="probe-los">Neu anfangen</button>` : `<button class="btn haupt gross" data-act="probe-los">Heft raus, los geht's</button>`}</main>`;
    }
    const n = S.einst.probeAnzahl;
    return `${kopf("Probe-Arbeit", true)}<main class="mitte">
      <div class="gross-tier">${TIER.tierSvg(S.tier.art, { stufe: L.stufe(S.punkte), traegt: S.traegt })}</div>
      <h1>Probe-Arbeit</h1>
      <p>${n} Aufgaben aus allen Themen, wie in einer echten Arbeit.<br>Du siehst erst am Ende, wie es gelaufen ist.</p>
      <p class="leise">Wenn du etwas nicht weißt, tippe auf «Überspringen». Die Aufgabe kommt am Ende noch einmal.</p>
      <button class="btn haupt gross" data-act="probe-los">Probe starten</button></main>`;
  }
  function pruefungStarten(f, thema) {
    const specs = L.buildPruefung(f, { seed: zufall(), thema }); if (!specs.length) return;
    ui = { ansicht: "probe", runde: { typ: "probe", plan: true, pruefThema: thema || null, specs, i: -1, ergebnisse: [], etappen: [{ titel: "Prüfung" }], nr: 0, fachId: f.id, start: Date.now() } };
    probeNaechste(); window.scrollTo(0, 0);
  }
  function pruefungFortsetzen() {
    const f = fach(), o = offenePruefung(f); if (!o) return;
    ui = { ansicht: "probe", runde: { typ: "probe", plan: true, pruefThema: o.thema, specs: o.specs.slice(), i: o.i - 1, ergebnisse: o.ergebnisse.slice(), etappen: [{ titel: "Prüfung" }], nr: 0, fachId: f.id, start: Date.now() } };
    probeNaechste(); window.scrollTo(0, 0);
  }
  function probeNaechste() {
    const P = ui.runde;
    P.i++;
    // Prüfungen nach Bauplan nach jeder Aufgabe sichern, damit eine Pause nichts kostet
    if (P.plan) { S.probeOffen = { fach: P.fachId, thema: P.pruefThema, specs: P.specs, i: P.i, ergebnisse: P.ergebnisse, datum: heute() }; speichern(); }
    if (P.i >= P.specs.length) return P.ergebnisse.some((e) => e && e.offen) ? korrekturStarten() : probeFertig();
    const s = P.specs[P.i];
    P.task = L.makeTask(rf(), s.teil, s.modus, s.seed);
    P.antwort = startAntwort(P.task); P.wahl = null; P.status = "offen"; P.falsch = []; P.fest = [];
    render(); window.scrollTo(0, 0);
    if (S.einst.vorlesen) vorlesen();
  }
  function probeAntwort(skip) {
    const P = ui.runde, t = P.task, s = P.specs[P.i], max = s.max || 1;
    const eintrag = (o) => Object.assign({ teil: t.teil, thema: t.thema, modus: s.modus, seed: s.seed, max, punkte: 0, ok: false }, o);
    if (skip) {
      if (!s.nochmal) { P.specs.push(Object.assign({}, s, { nochmal: true })); P.ergebnisse[P.i] = null; }
      else P.ergebnisse[P.i] = eintrag({ leer: true });
      return probeNaechste();
    }
    let a = P.antwort;
    if (t.art === "schreiben" || t.art === "zahl") { const el = document.getElementById("eingabe"); a = el ? el.value : ""; }
    if (t.art === "ergebnis") a = ergebnisLesen();
    if (t.art === "koord") a = koordLesen();
    if (t.art === "selbst") { P.ergebnisse[P.i] = eintrag({ offen: true }); return probeNaechste(); }
    const r = L.check(t, a);
    P.ergebnisse[P.i] = eintrag({ ok: !!r.ok, punkte: L.pruefPunkte(r, max), antwort: a });
    probeNaechste();
  }
  // Am Schluss: gezeichnete Aufgaben mit Lösungsbild und Prüfliste selbst korrigieren
  function korrekturStarten() { const P = ui.runde; P.kor = P.ergebnisse.findIndex((e) => e && e.offen); P.haken = []; ui.ansicht = "probe-korrektur"; render(); window.scrollTo(0, 0); }
  function probeKorrektur() {
    const P = ui.runde, e = P.ergebnisse[P.kor], t = L.makeTask(rf(), e.teil, e.modus, e.seed), alle = t.liste.every((_, i) => P.haken[i]);
    return `<header class="kopf runde-kopf"><div class="runde-info"><div class="runde-titel">${t.schreibt ? "Zum Schluss vergleichst du deinen Text" : "Zum Schluss korrigierst du deine Zeichnung selbst"}</div></div></header>
      <main class="aufgabe"><h2 class="frage">${esc(t.frage)}</h2>${pruefliste(t, P.haken, "kor-haken")}
      ${t.schreibt ? `<p class="leise">Für jeden Punkt, der bei dir steht, gibt es einen Teil der ${e.max} Punkte.</p><div class="knopfzeile"><button class="btn haupt" data-act="kor" data-arg="${selbstWert(P.haken.filter(Boolean).length, t.liste.length)}">Fertig verglichen (${textPunkte(P.haken, t, e.max)} von ${e.max} P)</button></div>` : `<p><b>${t.papier && t.papier.material.includes("Geodreieck") ? "Prüf ehrlich mit dem Geodreieck. Mehr als 1 mm daneben zählt als Fehler." : "Prüf ehrlich."}</b></p>
      <div class="knopfzeile"><button class="btn haupt" data-act="kor" data-arg="ja" ${alle ? "" : "disabled"}>Alles passt (${e.max} P)</button><button class="btn" data-act="kor" data-arg="fast">Kleine Abweichung (${Math.floor(e.max / 2)} P)</button><button class="btn leise-btn" data-act="kor" data-arg="nein">Stimmt noch nicht (0 P)</button></div>`}</main>`;
  }
  const textPunkte = (haken, t, max) => Math.round((max * t.liste.filter((_, i) => haken[i]).length) / t.liste.length);
  function korrekturAntwort(wert) {
    const P = ui.runde, e = P && P.ergebnisse[P.kor]; if (!e || !e.offen) return;
    const t = L.makeTask(rf(), e.teil, e.modus, e.seed);
    if (wert === "ja" && !t.liste.every((_, i) => P.haken[i])) return;
    const r = L.check({ art: "selbst" }, wert);
    delete e.offen; e.ok = r.ok; e.punkte = t.schreibt ? textPunkte(P.haken, t, e.max) : L.pruefPunkte(r, e.max); e.antwort = wert;
    if (P.ergebnisse.some((x) => x && x.offen)) return korrekturStarten();
    probeFertig();
  }
  function probeFertig() {
    const P = ui.runde, f = rf(), lvVorher = L.level(S.punkte), ges = P.ergebnisse.filter(Boolean);
    const zaehl = {}, gezaehlt = new Set();
    ges.forEach((e) => { const z = zaehl[e.thema] = zaehl[e.thema] || { p: 0, max: 0 }; z.p += e.punkte; z.max += e.max; });
    // Je Karte ein Eintrag im Lernstand: richtig nur, wenn alle Aufgaben dazu richtig waren
    ges.forEach((e) => { if (gezaehlt.has(e.teil)) return; gezaehlt.add(e.teil); L.record(S, f.id, e.teil, ges.filter((x) => x.teil === e.teil).every((x) => x.ok), heute()); });
    const punkte = ges.reduce((a, e) => a + e.punkte, 0), max = ges.reduce((a, e) => a + e.max, 0), richtig = ges.filter((e) => e.ok).length;
    const prozent = max ? Math.round((100 * punkte) / max) : 0;
    const themenP = {}; for (const th of Object.keys(zaehl)) themenP[th] = Math.round((100 * zaehl[th].p) / zaehl[th].max);
    tag().aufgaben += ges.length; tag().richtig += richtig;
    const ende = { ansicht: "probe-ende", prozent, themenP, falsch: ges.filter((e) => !e.ok).length, fachId: f.id };
    if (P.plan) {
      const fk = faktor(f), b = { muenzen: richtig * L.LOHN.richtig * fk, xp: richtig * L.LOHN.punkteRichtig * fk, tokens: 0 };
      S.muenzen += b.muenzen; S.punkte += b.xp; S.probeOffen = null;
      if (P.start) tag().sek += Math.min(45 * 60, Math.round((Date.now() - P.start) / 1000));
      if (P.pruefThema) { const c = L.campCheck(S, f.id, P.pruefThema, prozent, fk); b.muenzen += c.muenzen; b.tokens = c.tokens; Object.assign(ende, { medaille: c.medaille, geschafft: c.geschafft }); }
      else {
        (S.proben[f.id] = S.proben[f.id] || []).push({ datum: heute(), prozent, themen: themenP, punkte, max });
        const extra = (L.LOHN.probe + Math.round(prozent / 5)) * fk; b.muenzen += extra; b.tokens = prozent >= 80 ? 2 : prozent >= 50 ? 1 : 0;
        S.muenzen += extra; S.tokens += b.tokens;
      }
      Object.assign(ende, { plan: true, thema: P.pruefThema, punkte, max, liste: ges, belohnung: b });
    } else {
      (S.proben[f.id] = S.proben[f.id] || []).push({ datum: heute(), prozent, themen: themenP });
      const token = prozent >= 80 ? 1 : 0;
      S.muenzen += L.LOHN.probe; S.tokens += token; S.punkte += Math.round(prozent / 5);
      ende.belohnung = { muenzen: L.LOHN.probe, tokens: token, xp: Math.round(prozent / 5) };
    }
    speichern();
    ui = ende;
    pruefeLevelUp(lvVorher);
    render(); window.scrollTo(0, 0); if (prozent >= 80 || ende.geschafft || ui.levelUp) konfetti();
  }
  function probe() {
    const P = ui.runde, t = P.task, s = P.specs[P.i];
    const dots = P.specs.map((_, i) => `<i class="${i < P.i ? "fertig" : i === P.i ? "jetzt" : ""}"></i>`).join("");
    const titel = P.plan ? `${P.pruefThema ? "Prüfungs-Check" : "Klassenarbeit"}: Aufgabe ${Math.min(P.i + 1, P.specs.length)} von ${P.specs.length}` : `Probe-Arbeit: Aufgabe ${Math.min(P.i + 1, P.specs.length)} von ${P.specs.length}`;
    return `<header class="kopf runde-kopf"><button class="zurueck" data-act="${P.plan ? "camp-zurueck" : "heim"}" aria-label="${P.plan ? "Pause machen" : "Probe abbrechen"}">✕</button>
      <div class="runde-info"><div class="runde-titel">${esc(titel)}</div><div class="fortschritt">${dots}</div></div>
      <div class="mini-tier">${TIER.tierSvg(S.tier.art, { stufe: L.stufe(S.punkte), traegt: S.traegt })}</div></header>
      <main class="aufgabe art-${t.art}">${P.plan ? `<p class="punkte-schild">${esc(themaName(rf(), t.thema))}<b>${s.max} ${s.max === 1 ? "Punkt" : "Punkte"}</b></p>` : ""}${aufgabeHtml(t, P, true)}${t.art === "wahl" || t.art === "wahr" ? pruefKnopf(true, P.antwort !== "") : ""}</main>`;
  }
  // Jede Aufgabe zum Aufklappen: Aufgabe, eigene Antwort, Lösung und Erklärung
  function antwortText(t, e) {
    if (e.leer) return "übersprungen";
    const a = e.antwort;
    switch (t.art) {
      case "wahr": return a ? "Stimmt" : "Stimmt nicht";
      case "mehr": case "luecke": return (a || []).filter(Boolean).join(", ") || "nichts";
      case "koord": return `${t.name}(${a && a.x !== "" ? a.x : "?"}|${a && a.y !== "" ? a.y : "?"})`;
      case "gitter": return (a || []).map((p, i) => (p ? `${t.schritte[i].name}(${p[0]}|${p[1]})` : "")).filter(Boolean).join(", ") || "nichts";
      case "selbst": if (t.schreibt) return { ja: "Alles Wichtige steht da", fast: "Das meiste steht da", nein: "Es fehlt noch einiges" }[a] || ""; return { ja: "Zeichnung passt genau", fast: "Zeichnung mit kleiner Abweichung", nein: "Zeichnung stimmt noch nicht" }[a] || "";
      case "reihe": return (a || []).join(" → ");
      case "paare": return Object.keys(a || {}).map((l) => l + " → " + a[l]).join(", ");
      default: return a === "" || a == null ? "nichts" : String(a);
    }
  }
  function korrekturListe(f, liste) {
    return `<section class="korrektur"><h2>Deine Korrektur</h2><p class="leise">Tippe eine Aufgabe an, dann siehst du die Lösung.</p>${liste.map((e, i) => {
      const t = L.makeTask(f, e.teil, e.modus, e.seed); if (!t) return "";
      const bild = t.loesungBild || (t.art === "gitter" ? L.FIG.gitterSvg(t, null, { loesung: true }) : t.bild);
      const lk = loesungKasten(t) || (t.art === "mehr" ? `Richtig ist: <b>${esc(t.loesung.join(", "))}</b>` : "");
      return `<details class="kor ${e.ok ? "gut" : e.punkte ? "halb" : "falsch"}"><summary><span class="kor-kopf"><span class="kor-zeichen">${e.ok ? "✓" : e.punkte ? "~" : "✗"}</span><span>${i + 1}. ${esc(L.teilById(f, e.teil).name)}</span><b>${e.punkte}/${e.max}</b></span></summary>
        <div class="kor-innen">${t.papier ? `<ol>${t.papier.schritte.map((x) => `<li>${esc(x)}</li>`).join("")}</ol>` : ""}<p><b>${esc(t.frage)}</b>${t.text ? "<br>" + esc(t.text) : ""}</p>${bild ? `<figure class="fig geo-fig">${bild}</figure>` : ""}<p>Deine Antwort: ${esc(antwortText(t, e))}</p>${!e.ok && lk && t.art !== "selbst" ? `<p>${lk}</p>` : ""}<p class="leise">${esc(t.erklaerung)}</p></div></details>`;
    }).join("")}</section>`;
  }
  function probeEnde() {
    const f = fachById(ui.fachId) || fach();
    if (ui.plan) return pruefungEnde(f);
    const text = ui.prozent >= 80 ? "Wow, das sitzt schon richtig gut!" : ui.prozent >= 50 ? "Schon eine Menge geschafft! Mit etwas Üben wird es noch sicherer." : "Gut, dass du geübt hast! Jetzt weißt du, was du noch üben kannst.";
    return `${kopf("Probe-Arbeit")}<main class="mitte">
      <div class="gross-tier">${TIER.tierSvg(S.tier.art, { mood: "jubel", stufe: L.stufe(S.punkte), traegt: S.traegt })}</div>
      <h1>Probe geschafft!</h1><p>${text}</p>
      <div class="ergebnis-liste">${f.themen.filter((th) => ui.themenP[th.id] != null).map((th) => `<div class="ergebnis"><span>${esc(th.icon || "")} ${esc(th.name)}</span><span class="balken"><i style="width:${ui.themenP[th.id]}%"></i></span><b>${ui.themenP[th.id]} %</b></div>`).join("")}</div>
      ${belohnungHtml(ui.belohnung)}
      ${ui.belohnung && !ui.belohnung.tokens ? `<p class="regel">Ab 80 % gibt es einen Token.</p>` : ""}
      ${ui.falsch ? `<button class="btn haupt" data-act="kiste">Fehler üben (${(S.fehler[f.id] || []).length})</button>` : ""}
      <button class="btn leise-btn" data-act="heim">Zur Startseite</button></main>`;
  }
  function pruefungEnde(f) {
    const th = ui.thema ? f.themen.find((x) => x.id === ui.thema) : null;
    const luecken = L.koennen(S, f).filter((k) => ui.liste.some((e) => !e.ok && L.teilById(f, e.teil).karte.kann === k.id));
    const schwach = f.themen.filter((x) => ui.themenP[x.id] != null && ui.themenP[x.id] < 80).sort((a, b) => ui.themenP[a.id] - ui.themenP[b.id]);
    const kopfTeil = th
      ? `<div class="medaille-gross" aria-hidden="true">${MEDAILLE[ui.medaille] || "🎯"}</div><h1>${ui.medaille === "gold" ? "Gold! Das sitzt." : ui.medaille === "silber" ? "Station geschafft!" : ui.medaille ? "Schon mal Bronze" : "Guter erster Blick"}</h1><p>${ui.geschafft ? `«${esc(th.name)}» ist geschafft.${ui.medaille === "gold" ? "" : " Ab 80 % wird daraus Gold."}` : `Für Silber brauchst du ${L.CAMP_GESCHAFFT} %. Schau dir die Lösungen an, trainier noch eine Runde und versuch es gleich noch mal.`}</p>`
      : `<div class="gross-tier">${TIER.tierSvg(S.tier.art, { mood: "jubel", stufe: L.stufe(S.punkte), traegt: S.traegt })}</div><h1>${ui.prozent >= 80 ? "Stark! Du bist bereit." : ui.prozent >= 50 ? "Eine Menge geschafft!" : "Gut, dass du geübt hast!"}</h1><p>${ui.prozent >= 80 ? "So kannst du in die Arbeit gehen." : "Unten siehst du genau, was du noch üben kannst."}</p>`;
    return `${kopf(th ? "Prüfungs-Check" : "Probe-Klassenarbeit")}<main class="mitte">${kopfTeil}
      <div class="punkte-gross"><b>${ui.punkte}</b> von ${ui.max} Punkten</div>
      ${belohnungHtml(ui.belohnung)}
      ${th ? "" : `<div class="ergebnis-liste">${f.themen.filter((x) => ui.themenP[x.id] != null).map((x) => `<div class="ergebnis"><span>${esc(x.icon || "")} ${esc(x.name)}</span><span class="balken"><i style="width:${ui.themenP[x.id]}%"></i></span><b>${ui.themenP[x.id]} %</b></div>`).join("")}</div>`}
      ${luecken.length ? `<section class="luecken"><h2>Das übst du noch</h2><ul>${luecken.map((k) => `<li>${esc(k.text)}</li>`).join("")}</ul></section>` : `<p class="freispiel-text">Alles richtig. Besser geht es nicht!</p>`}
      ${th ? (ui.geschafft ? `<button class="btn haupt gross" data-act="camp">Weiter im Camp</button>` : `<button class="btn haupt gross" data-act="camp-training" data-arg="${esc(th.id)}">Noch eine Trainingsrunde</button>`) : schwach.length ? `<button class="btn haupt gross" data-act="camp-training" data-arg="${esc(schwach[0].id)}">Üben: ${esc(schwach[0].name)}</button>` : ""}
      ${th && ui.geschafft ? "" : `<button class="btn" data-act="camp">Zum Klausur-Camp</button>`}
      ${S.tokens ? `<button class="btn" data-act="spielhalle">Zur Spielhalle</button>` : ""}
      ${korrekturListe(f, ui.liste)}</main>`;
  }

  // ================= Klausur-Camp =================
  // Großes Feld auf der Startseite, solange die Arbeit bevorsteht
  const tageText = (d) => (d === 0 ? "Heute ist die Arbeit!" : d === 1 ? "Morgen ist die Arbeit" : `Noch ${d} Tage bis zur Arbeit`);
  function campHeld() {
    return camps().map((c) => {
      const st = L.campStand(S, c.f.id), T = L.planThemen(c.f), fertig = L.campFertig(S, c.f), n = esc(c.f.kurz || c.f.name);
      return `<section class="camp-held"><div class="camp-held-text"><h2>🏕️ Klausur-Camp ${n}</h2>
      <p><b>${tageText(c.d)}${c.d === 0 ? "" : "."}</b> ${c.d === 0 ? "Atme tief durch. Du hast dich gut vorbereitet." : `Bis dahin gibt es in ${n} <b>doppelte Münzen und XP</b>.`}</p>
      <div class="camp-punkte" aria-label="${fertig} von ${T.length} Stationen geschafft">${T.map((t) => `<span class="${st.medaillen[t.id] >= L.CAMP_GESCHAFFT ? "ok" : ""}">${MEDAILLE[L.medaille(st.medaillen[t.id])] || esc(t.icon)}</span>`).join("")}<span class="truhe${st.truhe ? " ok" : ""}">🎁</span></div></div>
      <button class="btn gross camp-knopf" data-act="camp" data-arg="${esc(c.f.id)}">${st.start ? "Weiter" : "Camp starten"}</button></section>`;
    }).join("");
  }
  const AMPEL = { offen: "noch nicht geübt", rot: "noch üben", gelb: "fast sicher", gruen: "sitzt" };
  const koennenListe = (f, liste) => `<ul class="koennen">${liste.map((k) => `<li class="${k.stufe}"><i aria-hidden="true"></i><span>${esc(k.text)}</span><small>${AMPEL[k.stufe]}</small></li>`).join("")}</ul>`;
  function schrittKnopf(f, s) {
    const n = s.thema ? themaName(f, s.thema) : "";
    switch (s.art) {
      case "erklaerung": return [`Erklärung ansehen: ${n}`, "erkl", f.id + ":" + s.thema, "📺"];
      case "training": return [`Training: ${n}`, "camp-training", s.thema, "💪"];
      case "check": return [`Prüfungs-Check: ${n}`, "check-los", s.thema, "🎯"];
      case "truhe": return ["Schatztruhe öffnen", "truhe", "", "🎁"];
      case "ueben": return [`Schwaches stärken: ${n}`, "camp-training", s.thema, "💪"];
      default: return ["Probe-Klassenarbeit schreiben", "probe-start", "", "📝"];
    }
  }
  function campSeite() {
    const f = campFach(); if (!f) return kopf("Klausur-Camp", true);
    const c = campAktiv(f), st = L.campStand(S, f.id), T = L.planThemen(f), fertig = L.campFertig(S, f), naechster = L.campSchritt(S, f), [text, akt, arg, icon] = schrittKnopf(f, naechster);
    const proben = (S.proben[f.id] || []).filter((p) => p.max), beste = proben.length ? proben.reduce((a, p) => (p.prozent > a.prozent ? p : a)) : null, o = offenePruefung(f);
    const truhe = ui.truhe ? `<section class="truhe-offen"><div class="medaille-gross">🎁</div><h2>Die Schatztruhe ist offen!</h2><p>Alle ${T.length} Stationen geschafft. Das hast du dir verdient:</p>${belohnungHtml({ muenzen: ui.truhe.muenzen, tokens: ui.truhe.tokens })}${ui.truhe.hut ? `<div class="gross-tier">${TIER.tierSvg(S.tier.art, { mood: "jubel", stufe: L.stufe(S.punkte), traegt: S.traegt })}</div><p><b>Und ein Doktorhut für ${esc(tierName())}!</b></p>` : ""}<div class="knopfzeile" style="justify-content:center"><button class="btn haupt" data-act="tier">Zum Laden</button></div></section>` : "";
    return `${kopf("Klausur-Camp", true)}<main class="liste camp">
      ${truhe}
      <section class="camp-ziel"><div><h1>${esc(f.icon)} ${esc(f.kurz || f.name)}: ${c ? tageText(c.d) : "Klausur-Camp"}</h1><p>${fertig < T.length ? `${fertig} von ${T.length} Stationen geschafft. Dann öffnet sich die Schatztruhe.` : st.truhe ? "Alle Stationen geschafft. Jetzt zählt die Probe-Klassenarbeit." : "Alle Stationen geschafft! Die Schatztruhe wartet."}</p></div>
        ${o ? `<button class="btn haupt gross" data-act="probe-weitermachen">📝 ${o.thema ? "Prüfungs-Check" : "Klassenarbeit"} weiterschreiben</button>` : `<button class="btn haupt gross" data-act="${akt}" data-arg="${esc(arg)}">${icon} ${esc(text)}</button>`}
        ${faktor(f) > 1 ? `<p class="bonus-band">✨ Doppelte Münzen und XP bis zur Arbeit</p>` : ""}</section>
      <ol class="pfad">${T.map((th, i) => {
        const m = st.medaillen[th.id], jetzt = naechster.thema === th.id, ok = m >= L.CAMP_GESCHAFFT;
        const schritt = (an, name) => `<span class="${an ? "ok" : ""}">${an ? "✓ " : ""}${name}</span>`;
        return `<li><button class="station${ok ? " ok" : ""}${jetzt ? " jetzt" : ""}" data-act="station" data-arg="${esc(th.id)}"><span class="station-icon">${MEDAILLE[L.medaille(m)] || esc(th.icon)}</span><span class="station-text"><b>${i + 1}. ${esc(th.name)}</b><span class="schritte">${schritt(S.gesehen[erklKey(f, th)], "Erklärung")}${schritt(st.training[th.id], "Training")}${schritt(ok, m != null ? `Check ${m} %` : "Check")}</span></span><span class="pfeil" aria-hidden="true">›</span></button></li>`;
      }).join("")}
        <li><button class="station truhe${st.truhe ? " ok" : ""}" data-act="truhe" ${!st.truhe && fertig === T.length ? "" : "disabled"}><span class="station-icon">🎁</span><span class="station-text"><b>Schatztruhe</b><span class="leise">${st.truhe ? "Geöffnet" : `${L.LOHN.truhe} Münzen und ${L.LOHN.truheTokens} Tokens${S.besitz.includes("doktorhut") ? "" : `, dazu ein Doktorhut für ${esc(tierName())}`}`}</span></span></button></li>
        <li><button class="station boss-station${beste && beste.prozent >= 80 ? " ok" : ""}" data-act="probe-start"><span class="station-icon">📝</span><span class="station-text"><b>Probe-Klassenarbeit</b><span class="leise">${beste ? `Bestes Ergebnis: ${beste.punkte} von ${beste.max} Punkten` : "Wie am Freitag, mit Punkten und Korrektur"}</span></span><span class="pfeil" aria-hidden="true">›</span></button></li></ol>
      <section class="karte"><h2>Was sitzt schon?</h2>${T.map((th) => `<h3>${esc(th.icon)} ${esc(th.name)}</h3>${koennenListe(f, L.koennen(S, f).filter((k) => k.thema === th.id))}`).join("")}</section>
      <section class="karte"><h2>🎒 Für die Arbeit einpacken</h2><ul>${(f.packliste || []).map((x) => `<li>${esc(x)}</li>`).join("")}</ul><h2>Profi-Tipps</h2><ul>${(f.tipps || []).map((x) => `<li>${esc(x)}</li>`).join("")}</ul></section></main>`.replace("Wie am Freitag", c ? "Wie " + (c.d === 0 ? "heute" : c.d === 1 ? "morgen" : "am " + ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"][new Date(arbeitInfo(f).datum + "T12:00:00").getDay()]) : "Wie in echt");
  }
  function stationSeite() {
    const f = campFach(), th = f.themen.find((x) => x.id === ui.thema) || f.themen[0], st = L.campStand(S, f.id), m = st.medaillen[th.id], fk = faktor(f);
    const gesehen = !!S.gesehen[erklKey(f, th)], training = !!st.training[th.id], max = (th.pruefung || []).reduce((a, x) => a + x.p, 0);
    const karte = (nr, ok, haupt, icon, titel, text, akt, arg) => `<button class="station${ok ? " ok" : ""}${haupt ? " jetzt" : ""}" data-act="${akt}" data-arg="${esc(arg)}"><span class="station-icon">${icon}</span><span class="station-text"><b>${nr}. ${titel}</b><span class="leise">${text}</span></span><span class="pfeil" aria-hidden="true">›</span></button>`;
    return `<header class="kopf"><h1 class="titel"><button class="zurueck" data-act="camp" aria-label="Zurück zum Camp">‹</button>${esc(th.icon)} ${esc(th.name)}</h1><div class="chips"><div class="muenzen" aria-label="${S.muenzen} Münzen">${TIER.muenze()} <b>${S.muenzen}</b></div></div></header>
      <main class="liste camp">${warumBox(th)}
      ${karte(1, gesehen, !gesehen && !training, "📺", "So geht's", gesehen ? "Check geschafft. Noch mal ansehen?" : `${th.erklaerung.length} kurze Folien, +${L.LOHN.erklaerung * fk} Münzen für den Check`, "erkl", f.id + ":" + th.id)}
      ${karte(2, training, gesehen && !training, "💪", "Training", `${S.einst.etappe} Aufgaben mit Tipps, bis zu ${S.einst.etappe * L.LOHN.richtig * fk + L.LOHN.etappe * fk + (S.einst.etappe >= 5 ? L.LOHN.comboBonus * fk : 0)} Münzen`, "camp-training", th.id)}
      ${karte(3, m >= L.CAMP_GESCHAFFT, training && !(m >= L.CAMP_GESCHAFFT), MEDAILLE[L.medaille(m)] || "🎯", "Prüfungs-Check", m != null ? `Dein bestes Ergebnis: ${m} %. ${m >= 80 ? "Gold!" : "Ab 80 % gibt es Gold."}` : `${(th.pruefung || []).length} Prüfungsaufgaben, ${max} Punkte. Gold bringt ${L.LOHN.gold * fk} Münzen und einen Token.`, "check-los", th.id)}
      <section class="karte"><h2>Das musst du können</h2>${koennenListe(f, L.koennen(S, f).filter((k) => k.thema === th.id))}${th.buch ? `<p class="leise">📘 Im Schulbuch: ${esc(th.buch)}</p>` : ""}</section>
      ${th.karten.filter((k) => k.typ === "auftrag").length ? `<button class="btn" data-act="auftraege">⚡ Challenges: echte Aufträge für Extra-Münzen</button>` : ""}</main>`;
  }
  // Für Eltern: Ampel je Fähigkeit, Stationen und die letzte Klassenarbeit Aufgabe für Aufgabe
  function elternKlausur(f) {
    const st = L.campStand(S, f.id), T = L.planThemen(f), k = L.koennen(S, f), rot = k.filter((x) => x.stufe === "rot"), gelb = k.filter((x) => x.stufe === "gelb"), luecken = rot.length ? rot : gelb, letzte = (S.proben[f.id] || []).filter((p) => p.max).slice(-1)[0];
    return `<h2>Klausur-Check</h2>
      <p>${luecken.length ? `${rot.length ? "Hier hakt es noch" : "Nichts ist rot. Diese Punkte brauchen noch eine Runde"}:</p><ul>${luecken.map((x) => `<li><b>${esc(x.text)}</b></li>`).join("")}</ul><p>${k.some((x) => x.stufe === "offen") ? "Einiges wurde noch gar nicht geübt, siehe unten." : ""}` : k.some((x) => x.stufe === "gruen") ? "Was bisher geübt wurde, sitzt." : "Noch keine Ergebnisse. Nach den ersten Aufgaben steht hier, wo es noch hakt."}</p>
      ${T.map((th) => `<h3>${esc(th.name)} ${st.medaillen[th.id] != null ? `${MEDAILLE[L.medaille(st.medaillen[th.id])]} ${st.medaillen[th.id]} %` : ""}</h3>${koennenListe(f, k.filter((x) => x.thema === th.id))}`).join("")}
      ${letzte ? `<p>Letzte Probe-Klassenarbeit (${datumKurz(letzte.datum)}): <b>${letzte.punkte} von ${letzte.max} Punkten</b>. ${T.filter((t) => letzte.themen[t.id] != null).map((t) => `${esc(t.name)} ${letzte.themen[t.id]} %`).join(", ")}.</p>` : `<p class="leise">Noch keine Probe-Klassenarbeit geschrieben.</p>`}
      <p class="leise klein">Grün: mehrere Aufgaben dazu saßen zuletzt. Gelb: fast sicher. Rot: zuletzt oft falsch. Texte und Zeichnungen auf Papier prüft Ihr Kind selbst mit einer Liste. Ein Blick aufs Blatt lohnt sich, vor allem bei den Texten.</p>`;
  }

  // ================= Tier =================
  const raumName = (id) => (L.RAEUME.find((r) => r.id === id) || L.RAEUME[0]).name;
  const nachbarRaum = (schritt) => { const i = L.RAEUME.findIndex((r) => r.id === S.raum); return L.RAEUME[(i + schritt + L.RAEUME.length) % L.RAEUME.length].id; };
  function tierSeite() {
    const reiter = ui.reiter || "futter";
    const angebot = L.laden(S.tier.art);
    let liste = reiter === "futter" ? angebot.snacks : reiter === "zubehoer" ? angebot.zubehoer : reiter === "zimmer" ? angebot.zimmer : [];
    // schon gekaufte Dinge aus früheren Versionen bleiben sichtbar
    if (reiter === "zimmer") liste = liste.concat(S.besitz.map(L.shopDing).filter((d) => d && !liste.some((x) => x.id === d.id) && !L.SHOP.zubehoer.some((x) => x.id === d.id)));
    const st = L.stufe(S.punkte), naechste = L.STUFEN[st + 1];
    return `${kopf(tierName(), true)}<main class="tier-seite">
      <section class="zimmer-box gross${ui.mood ? " " + ui.mood : ""}${ui.lauf ? " " + ui.lauf : ""}" data-act="streicheln" aria-label="${esc(tierName())} streicheln">
        ${TIER.zimmerSvg(S.tier.art, { besitz: L.imRaum(S), traegt: S.traegt, stufe: st, mood: ui.mood || "froh", besuch: S.besuch ? L.freund(S.besuch) : null, raum: S.raum })}
        ${S.tier.art === "hund" ? `<span class="raum-name">${esc(raumName(S.raum))}</span><button class="raum-pfeil links" data-act="raum" data-arg="-1" aria-label="${esc(tierName())} geht ins ${esc(raumName(nachbarRaum(-1)))}">‹ ${esc(raumName(nachbarRaum(-1)))}</button><button class="raum-pfeil rechts" data-act="raum" data-arg="1" aria-label="${esc(tierName())} geht ins ${esc(raumName(nachbarRaum(1)))}">${esc(raumName(nachbarRaum(1)))} ›</button>` : ""}
        ${ui.sagt ? `<div class="sprechblase">${esc(ui.sagt)}</div>` : ""}
        ${ui.mood === "jubel" ? `<div class="herzen" aria-hidden="true"><i>❤</i><i>❤</i><i>❤</i></div>` : ""}
      </section>
      <p class="leise mitte-text">${naechste ? `Noch ${naechste.ab - S.punkte} XP, dann wächst ${esc(tierName())}.` : `${esc(tierName())} ist ausgewachsen.`}</p>
      <nav class="reiter">
        <button class="${reiter === "futter" ? "aktiv" : ""}" data-act="tier-reiter" data-arg="futter">Futter</button>
        <button class="${reiter === "zubehoer" ? "aktiv" : ""}" data-act="tier-reiter" data-arg="zubehoer">Outfit</button>
        <button class="${reiter === "zimmer" ? "aktiv" : ""}" data-act="tier-reiter" data-arg="zimmer">Zimmer</button>
        ${S.tier.art === "hund" ? `<button class="${reiter === "freunde" ? "aktiv" : ""}" data-act="tier-reiter" data-arg="freunde">Freunde</button>` : ""}
        <button class="${reiter === "design" ? "aktiv" : ""}" data-act="tier-reiter" data-arg="design">App-Design</button>
      </nav>
      ${reiter === "design" ? `<p class="leise">Neue Designs schaltest du mit Level frei.</p><div class="themen-wahl">${L.THEMES.map((t) => { const frei = level() >= t.ab; return `<button class="theme-knopf${S.theme === t.id ? " aktiv" : ""}" style="background:${THEME_FARBEN[t.id][0]};color:${THEME_FARBEN[t.id][1]}" data-act="theme" data-arg="${t.id}" ${frei ? "" : "disabled"}>${esc(t.name)}<i style="background:${THEME_FARBEN[t.id][2]}"></i><small>${S.theme === t.id ? "aktiv" : frei ? "wählen" : "ab Level " + t.ab}</small></button>`; }).join("")}</div>` : ""}
      ${reiter === "freunde" ? freundebuch() : ""}
      ${reiter === "zubehoer" || reiter === "zimmer" ? `<p class="leise laden-stand">${reiter === "zubehoer" ? `${angebot.zubehoer.filter((d) => S.besitz.includes(d.id)).length} von ${angebot.zubehoer.length} Outfit-Teilen` : `${angebot.zimmer.filter((d) => S.besitz.includes(d.id)).length} von ${angebot.zimmer.length} Sachen fürs Zimmer`} gesammelt</p>` : ""}
      <div class="laden">${liste.map((d) => {
        const hat = S.besitz.includes(d.id), an = S.traegt.includes(d.id);
        const b = L.bedingung(S, d.bed);
        const preis = `<span class="preis">${d.preis} ${TIER.muenze()}</span>`;
        const wo = reiter === "zimmer" && hat ? L.raumVon(S, d.id) : null;
        const unter = reiter === "futter" ? preis : hat ? (reiter === "zubehoer" ? (an ? "trägt es" : "anziehen") : wo === S.raum ? "steht hier · wegräumen" : wo === "" ? "weggeräumt · aufstellen" : `im ${esc(raumName(wo))} · herholen`) : !b.ok ? `🔒 ${esc(b.text)}` : preis;
        return `<button class="laden-ding${hat ? " hat" : ""}${an || (wo && wo === S.raum) ? " an" : ""}${!hat && (S.muenzen < d.preis || !b.ok) ? " teuer" : ""}${!hat && !b.ok ? " gesperrt" : ""}" data-act="${reiter === "zimmer" && hat ? "aufstellen" : "kaufen"}" data-arg="${d.id}"><span class="icon">${TIER.ladenIcon(d.id) || d.icon}</span><span>${esc(d.name)}</span><small>${unter}</small></button>`;
      }).join("")}</div></main>`;
  }
  // Hundefreundebuch: alle Freunde als Karten, gesperrte als Silhouette mit Bedingung und Preis
  const herzen = (n) => `<span class="herzen-reihe" aria-label="${n} von 5 Freundschaftsherzen">${[0, 1, 2, 3, 4].map((i) => `<i class="${i < n ? "voll" : ""}">❤</i>`).join("")}</span>`;
  function freundebuch() {
    const anzahl = Object.keys(S.freunde).length;
    if (ui.freund) return freundSeite(L.freund(ui.freund));
    return `<div class="freundebuch-kopf"><h2>Hundefreundebuch</h2><p class="leise">${anzahl} von ${L.FREUNDE.length} Freunden. Lade sie ein, wenn du genug geschafft hast. Ist ein Freund zu Besuch und du schaffst die Mission, wächst eure Freundschaft um ein Herz. Bei 5 Herzen seid ihr beste Freunde, und es gibt ein Geschenk.</p></div>
      <div class="freunde-raster">${L.FREUNDE.map((f) => {
        const da = S.freunde[f.id], b = L.bedingung(S, f.bed);
        if (da) return `<button class="freund-karte${S.besuch === f.id ? " besuch" : ""}${da.herzen >= 5 ? " beste" : ""}" data-act="freund" data-arg="${f.id}"><span class="freund-bild">${TIER.freundSvg(f)}</span><b>${esc(f.name)}</b><small>${esc(f.rasse)}</small>${herzen(da.herzen)}${S.besuch === f.id ? `<span class="badge">zu Besuch</span>` : ""}</button>`;
        return `<button class="freund-karte zu${b.ok ? " bereit" : ""}" data-act="freund" data-arg="${f.id}"><span class="freund-bild schatten">${TIER.freundSvg(f)}</span><b>???</b><small>${esc(f.rasse)}</small><small class="bed">${b.ok ? `${f.preis} ${TIER.muenze()}` : `🔒 ${esc(b.text)}<br>${b.ist} / ${b.soll}`}</small></button>`;
      }).join("")}</div>`;
  }
  function freundSeite(f) {
    const da = S.freunde[f.id], b = L.bedingung(S, f.bed);
    const zeile = (k, v) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`;
    if (!da) return `<div class="steckbrief zu"><button class="btn leise-btn" data-act="freund" data-arg="">‹ Zum Freundebuch</button>
      <div class="freund-gross schatten">${TIER.freundSvg(f)}</div><h2>Ein ${esc(f.rasse)} möchte dich kennenlernen</h2>
      ${f.bed ? `<p>${b.ok ? "✓" : "🔒"} ${esc(b.text)}: <b>${b.ist} von ${b.soll}</b></p><div class="balken"><i style="width:${Math.round((100 * b.ist) / b.soll)}%"></i></div>` : ""}
      <p>Einladen kostet <b>${f.preis}</b> ${TIER.muenze()}. Du hast ${S.muenzen}.</p>
      <button class="btn haupt gross" data-act="einladen" data-arg="${f.id}" ${b.ok && S.muenzen >= f.preis ? "" : "disabled"}>Einladen</button>
      ${!b.ok ? `<p class="leise klein">Erst schaffen, dann einladen. Das Üben bringt dich hin.</p>` : S.muenzen < f.preis ? `<p class="leise klein">Noch ${f.preis - S.muenzen} Münzen. Die bekommst du beim Üben.</p>` : ""}</div>`;
    return `<div class="steckbrief"><button class="btn leise-btn" data-act="freund" data-arg="">‹ Zum Freundebuch</button>
      <div class="freund-gross">${TIER.freundSvg(f, { mood: S.besuch === f.id ? "jubel" : "froh" })}</div>
      <h2>${esc(f.name)}</h2>${herzen(da.herzen)}${da.herzen >= 5 ? `<p class="beste-freunde">Beste Freunde!</p>` : `<p class="leise klein">Noch ${5 - da.herzen} ${5 - da.herzen === 1 ? "Herz" : "Herzen"} bis «beste Freunde». Ein Herz gibt es für jeden Tag mit geschaffter Mission, an dem ${esc(f.name)} zu Besuch ist.</p>`}
      <dl>${zeile("Rasse", f.rasse)}${zeile("Lieblingsspiel", f.spiel)}${zeile("Lieblingsleckerli", f.leckerli)}${zeile("Bester Trick", f.trick)}${zeile("Motto", f.motto)}${zeile("Freunde seit", datumKurz(da.seit))}</dl>
      <p class="merk">🐾 Wusstest du? ${esc(f.fakt)}</p>
      ${S.besuch === f.id ? `<button class="btn" data-act="besuch" data-arg="">Nach Hause bringen</button>` : `<button class="btn haupt" data-act="besuch" data-arg="${f.id}">Zu Besuch einladen</button>`}</div>`;
  }
  const datumKurz = (iso) => { const [j, m, t] = iso.split("-"); return `${Number(t)}.${Number(m)}.${j}`; };
  let moodTimer = null;
  function tierReagiert(mood, sagt, ms) {
    ui.mood = mood; ui.sagt = sagt; render();
    clearTimeout(moodTimer); moodTimer = setTimeout(() => { if (ui.ansicht === "tier") { ui.mood = null; ui.sagt = null; render(); } }, ms || 2200);
  }

  // ================= Spielhalle =================
  const SPIELE = { finn: { name: () => "Finn im Leuchtpilzwald", text: "Jump'n'Run mit Finn, dem kleinen Wüstenfuchs: 103 Level von Pilzwald bis Vulkan, ab Level 44 mit Rätseln: Kisten schieben, Glockenmelodien nachspielen, Rechentore. Dazu sieben Bosskämpfe, ab Level 64 lange Reisen und ab Level 84 Flammendüsen und Verfolgungsjagden. Ein Token ist ein Level. Schaffst du es, ist das nächste frei." }, tauchen: { name: () => "Tiefsee-Abenteuer", text: "Tauch durchs bunte Korallenriff bis in die dunkle Tiefsee. Entdecke Meerestiere, sammle Perlen und finde Schatztruhen. Luft holst du oben an der Oberfläche oder in den Blasen." }, kart: { name: () => "Turbo Kart", text: "44 Level auf zwanzig Strecken, von der Blumenwiese bis über die Wolken: Rennen, Sammeln, Slalom, Eis ausliefern und den Frechdachs fangen. Sammle Sterne und hol dir acht Pokale!" }, sprung: { name: () => "Sky Jump", text: "Von Wolke zu Wolke nach oben, bis ins All. Federn katapultieren dich hoch, braune Wolken bröckeln." }, run: { name: () => `${tierName()} Run`, text: "Springen, Doppelsprung, Knochen sammeln. Wie weit kommst du?" } };
  const KART = window.LN_KART;
  // Hundert Bilder für das Zahlentor, aus der 100er-Liste (Karten «Welche Zahl hat das Bild …»)
  let zahlenBilder = null;
  function kartBilder() {
    if (!zahlenBilder) { zahlenBilder = []; const f = window.LN_FAECHER.find((x) => x.id === "merkliste"); if (f) for (const th of f.themen) for (const k of th.karten) { const m = /-bild$/.test(k.id) && k.id.match(/\d+/); if (m) zahlenBilder[Number(m[0]) - 1] = k.antwort; } }
    return zahlenBilder;
  }
  const spielRest = () => Math.max(0, S.einst.spieleProTag - (tagLesen().spiele || 0));
  function spielSperre() {
    return !S.einst.spieleProTag ? "Die Spielhalle ist gerade ausgeschaltet." : S.freispiele ? "" : !S.tokens ? `Keine Tokens. Hol dir welche in der Mission: ${L.tokenNoetig(S.einst.etappe)} von ${S.einst.etappe} auf Anhieb richtig.` : !spielRest() ? "Für heute ist die Spielhalle zu. Morgen geht es weiter." : "";
  }
  function kartSeite() {
    return `${kopf("Turbo Kart", true)}<main class="liste kart-seite">
      <div class="tokens-gross">${TOKEN} ${S.tokens}${S.freispiele ? ` <span class="freispiel-chip">+${S.freispiele} Freispiel${S.freispiele > 1 ? "e" : ""}</span>` : ""}</div>
      ${KART.auswahl({ stand: S.spiele.kart, gewaehlt: ui.kartLevel, sperre: spielSperre(), kosten: S.freispiele ? "Freispiel" : "1 Token", ding: "Knochen" })}
      <button class="btn" data-act="spielhalle">Zur Spielhalle</button></main>`;
  }
  function spielhalle() {
    const rest = spielRest();
    const sperre = spielSperre();
    return `${kopf("Spielhalle", true)}<main class="liste spielhalle">
      <div class="tokens-gross">${TOKEN} ${S.tokens}</div>
      ${S.freispiele && S.einst.spieleProTag ? `<p class="freispiel-text">🎮 Du hast ${S.freispiele === 1 ? "ein Freispiel" : S.freispiele + " Freispiele"} aus Zusatzaufgaben. Die nächste Runde kostet nichts!</p>` : ""}
      <p class="leise">Eine Runde kostet einen Token. ${S.einst.spieleProTag ? `Heute noch ${rest} ${rest === 1 ? "Runde" : "Runden"}.` : ""}</p>
      ${sperre ? `<p class="hinweis">${sperre}</p>` : ""}
      ${Object.keys(SPIELE).map((art) => `<article class="spiel-karte"><div><h2>${esc(SPIELE[art].name())}</h2><p>${SPIELE[art].text}</p><p>Rekord: <b>${S.spiele[art].best}</b>${art === "kart" ? ` · Siege: <b>${S.spiele.kart.siege || 0}</b> · Sterne: <b>${KART.sterneGesamt(S.spiele.kart)} von ${KART.LEVEL.length * 3}</b>` : ""}${art === "finn" ? ` · Freie Level: <b>${S.spiele.finn.stufe + 1} von ${L.FINN_LEVEL}</b>` : ""}${art === "tauchen" && window.LN_TAUCHEN ? ` · Entdeckt: <b>${S.spiele.tauchen.entdeckt.length} von ${window.LN_TAUCHEN.TIERE.length}</b>` : ""}</p>${art === "tauchen" ? `<button class="btn leise-btn" data-act="album">🐠 Meeres-Album ansehen</button>` : ""}</div>${art === "kart" ? `<button class="btn haupt gross" data-act="kart">Level wählen</button>` : `<button class="btn haupt gross" data-act="spiel-start" data-arg="${art}" ${sperre ? "disabled" : ""}>Spielen</button>`}</article>`).join("")}
      <p class="regel">Tokens gibt es für jede Etappe mit ${L.tokenNoetig(S.einst.etappe)} von ${S.einst.etappe} auf Anhieb richtig, für jede geschaffte Mission und für Probe-Arbeiten ab 80 %.</p>
    </main>`;
  }
  function album() {
    const D = window.LN_TAUCHEN; if (!D) return kopf("Meeres-Album", true);
    const hat = S.spiele.tauchen.entdeckt;
    const zonen = ["Korallenriff", "Offenes Meer", "Tiefsee"];
    return `${kopf("Meeres-Album", true)}<main class="liste">
      <p class="leise">${hat.length} von ${D.TIERE.length} Meerestieren entdeckt. Im Tiefsee-Abenteuer findest du die anderen.</p>
      <div class="album">${D.TIERE.map((t) => hat.indexOf(t.id) >= 0 ? `<div class="album-karte"><img class="album-bild" alt="" src="${D.bild ? D.bild(t.id) : ""}"><b>${esc(t.name)}</b><small class="leise">${zonen[t.zone]}</small><p>${esc(t.fakt)}</p></div>` : `<div class="album-karte offen"><span class="album-punkt">?</span><b>Noch nicht entdeckt</b><small class="leise">${zonen[t.zone]}</small></div>`).join("")}</div>
      <button class="btn haupt" data-act="spielhalle">Zur Spielhalle</button></main>`;
  }
  let spielCtrl = null;
  function spielSeite() {
    const art = ui.spielArt;
    const kopfzeile = `<header class="kopf runde-kopf"><button class="zurueck" data-act="spiel-abbrechen" aria-label="Spiel beenden">✕</button><div class="runde-info"><div class="runde-titel">${esc(SPIELE[art].name())}</div></div><div class="hud"><span>Punkte <b id="hud-punkte">0</b></span><span>Rekord <b>${S.spiele[art].best}</b></span></div></header>`;
    if (art === "sprung") return `${kopfzeile}<main class="spiel spiel-sprung"><div class="sprung-platz"><canvas class="spielfeld" aria-label="Spielfeld"></canvas></div>
      <div class="steuerung"><button data-spiel="links" aria-label="Nach links">◀</button><span class="sprung-info"><b id="hud-hoehe">0 m</b><small id="hud-zeit">3:00</small></span><button data-spiel="rechts" aria-label="Nach rechts">▶</button></div>
      <p class="leise klein mitte-text">Halte links oder rechts gedrückt, auf dem Spielfeld oder mit den Knöpfen.</p></main>`;
    if (art === "finn") return `${kopfzeile}<main class="spiel spiel-finn"><iframe class="finn-frame" src="finn/index.html?unlock=${S.spiele.finn.stufe}&level=${S.spiele.finn.stufe}" title="Finn im Leuchtpilzwald"></iframe></main>`;
    if (art === "tauchen") return `${kopfzeile}<main class="spiel spiel-tauchen"><div class="tauch-platz"><canvas class="spielfeld" aria-label="Spielfeld"></canvas></div>
      <p class="leise klein mitte-text">Finger aufs Wasser legen: Dorthin schwimmst du. Schwimm nah an ein Tier mit «?», dann hast du es entdeckt. Vorsicht vor Quallen!</p></main>`;
    if (art === "kart") return `${kopfzeile}<main class="spiel spiel-kart"><div class="run-platz"><canvas class="spielfeld" aria-label="Spielfeld"></canvas></div>
      <div class="steuerung"><button data-spiel="links" aria-label="Nach links">◀</button><button class="item-knopf" data-spiel="item" aria-label="Item benutzen">Item</button><button data-spiel="rechts" aria-label="Nach rechts">▶</button></div>
      <p class="leise klein mitte-text">Gas gibt dein Kart von selbst. Links oder rechts gedrückt halten, auf dem Bild oder mit den Knöpfen. Durch die Kurve lenken, dann loslassen: Funken-Turbo!</p></main>`;
    return `${kopfzeile}<main class="spiel spiel-run"><div class="run-platz"><canvas class="spielfeld" aria-label="Spielfeld"></canvas></div>
      <p class="leise">Tippen: springen. Länger drücken: höher. In der Luft noch mal tippen: Doppelsprung.</p></main>`;
  }
  function spielStarten(art, level) {
    const lv = art === "kart" ? Math.min(level == null ? S.spiele.kart.frei : level, S.spiele.kart.frei) : null;
    const r = L.spielStart(S, art, heute());
    if (!r.ok) { toast(r.grund === "tokens" ? "Keine Tokens mehr. Die gibt es in der Mission." : r.grund === "aus" ? "Die Spielhalle ist gerade ausgeschaltet." : "Für heute ist die Spielhalle zu."); gehe("spielhalle"); return; }
    speichern();
    gehe("spiel", { spielArt: art, spielNeu: true, kartLevel: lv });
  }
  function spielStartenNachRender() {
    const box = app.querySelector(".spiel"); if (!box || spielCtrl) return;
    ui.spielNeu = false;
    const art = ui.spielArt, A = TIER.ARTEN[S.tier.art] || {};
    if (art === "finn") {
      // Finn läuft in einem eigenen Rahmen und meldet seinen Stand per Nachricht
      let stand = { punkte: 0, beeren: 0, level: S.spiele.finn.stufe, geschafft: false, name: "" }, aus = false;
      const hoer = (e) => {
        if (e.origin !== location.origin || !e.data || typeof e.data.finn !== "string") return;
        const d = e.data; stand = { punkte: Math.max(0, Math.floor(Number(d.punkte) || 0)), beeren: Math.max(0, Math.floor(Number(d.beeren) || 0)), level: Math.max(0, Math.min(L.FINN_LEVEL - 1, Math.floor(Number(d.level) || 0))), geschafft: !!d.geschafft, name: String(d.name || "").slice(0, 40) };
        const el = document.getElementById("hud-punkte"); if (el) el.textContent = stand.punkte;
        if (d.finn === "ende") fertig();
      };
      const fertig = () => {
        if (aus) return; aus = true; window.removeEventListener("message", hoer);
        const neu = stand.geschafft && L.finnGeschafft(S, stand.level);
        const fr = box.querySelector("iframe"); if (fr) fr.remove();
        spielVorbei("finn", Object.assign({}, stand, { neu }));
      };
      window.addEventListener("message", hoer);
      spielCtrl = { ende: fertig, stopp: () => { aus = true; window.removeEventListener("message", hoer); } };
      const fr = box.querySelector("iframe"); if (fr) fr.addEventListener("load", () => { try { fr.contentWindow.focus(); } catch (e) { /* egal */ } });
      return;
    }
    if (art === "tauchen") {
      spielCtrl = window.LN_TAUCHEN.starte(box, {
        seed: zufall(), manuell: !!TEST.spielManuell, figur: "hund", entdeckt: S.spiele.tauchen.entdeckt,
        farben: { fell: A.farbe, dunkel: A.dunkel, hell: A.hell || A.bauch, halsband: S.traegt.includes("halsband") },
        onPunkte: (z) => { const el = document.getElementById("hud-punkte"); if (el && el.textContent !== String(z.punkte)) el.textContent = z.punkte; },
        onEntdeckt: (tier, neu) => { if (neu && S.spiele.tauchen.entdeckt.indexOf(tier.id) < 0) { S.spiele.tauchen.entdeckt.push(tier.id); speichern(); ton(12); } },
        onEnde: (erg) => spielVorbei(art, erg),
      });
      return;
    }
    if (art === "kart") {
      spielCtrl = KART.starte(box, {
        seed: zufall(), manuell: !!TEST.spielManuell, level: ui.kartLevel, stand: S.spiele.kart, bilder: kartBilder(), rechnen: "einmaleins", toene: S.einst.toene, sammel: "knochen",
        tier: { fell: A.farbe, dunkel: A.dunkel, halsband: S.traegt.includes("halsband") },
        onPunkte: (z) => { const el = document.getElementById("hud-punkte"); if (el && el.textContent !== String(z.punkte)) el.textContent = z.punkte; },
        onEnde: (erg) => spielVorbei(art, erg),
      });
      return;
    }
    spielCtrl = window.LN_SPIELE.starte(box, {
      art, seed: zufall(), manuell: !!TEST.spielManuell,
      tier: { fell: A.farbe, dunkel: A.dunkel, hell: A.hell || A.bauch, halsband: S.traegt.includes("halsband") },
      onPunkte: (z) => {
        const set = (id, v) => { const el = document.getElementById(id); if (el && el.textContent !== String(v)) el.textContent = v; };
        set("hud-punkte", z.punkte);
        if (art === "sprung") { set("hud-hoehe", Math.floor(z.maxY / 10) + " m"); const rest = Math.max(0, window.LN_SPIELE.SPRUNG.ZEITLIMIT / 1000 - z.t); set("hud-zeit", Math.floor(rest / 60) + ":" + String(Math.floor(rest % 60)).padStart(2, "0")); }
      },
      onEnde: (erg) => spielVorbei(art, erg),
    });
  }
  function spielVorbei(art, erg) {
    const r = L.spielEnde(S, art, erg.punkte, ui.spielAbbruch ? 0 : erg.platz);
    const kr = art === "kart" ? KART.eintragen(S.spiele.kart, erg) : null;
    speichern();
    const box = app.querySelector(".spiel"); if (!box) return;
    const rest = Math.max(0, S.einst.spieleProTag - (tagLesen().spiele || 0));
    const geht = S.einst.spieleProTag && ((S.tokens > 0 && rest > 0) || S.freispiele > 0);
    const tName = (id) => { const x = window.LN_TAUCHEN && window.LN_TAUCHEN.TIERE.find((t) => t.id === id); return x ? x.name : id; };
    const grund = art === "finn" ? (erg.geschafft ? "Level geschafft!" : ui.spielAbbruch ? "Spiel beendet." : "Diesmal nicht geschafft. Beim nächsten Mal klappt es!") : ui.spielAbbruch ? "Spiel beendet." : art === "tauchen" ? (erg.grund === "luft" ? "Die Luft ist alle, ab nach oben!" : "Zeit um, auftauchen!") : erg.zeitUm ? "Zeit um." : art === "sprung" ? "Abgestürzt." : erg.grund === "grube" ? "In die Grube gefallen." : "Zusammengestoßen.";
    const el = document.createElement("div"); el.className = "spiel-ende";
    el.innerHTML = `<div class="dialog" role="dialog" aria-label="Ergebnis"><p class="leise">${grund}</p><div class="zahl">${erg.punkte}</div><p>${r.rekord ? "Neuer Rekord!" : `Rekord: ${S.spiele[art].best}`}</p>${art === "tauchen" ? `<p class="leise">${erg.perlen} Perlen, ${erg.schaetze} ${erg.schaetze === 1 ? "Schatztruhe" : "Schatztruhen"}</p>${erg.neu.length ? `<p class="freispiel-text">Neu entdeckt: ${esc(erg.neu.map(tName).join(", "))}</p>` : ""}<p class="leise">Im Album: ${S.spiele.tauchen.entdeckt.length} von ${window.LN_TAUCHEN.TIERE.length} Meerestieren</p>` : art === "finn" ? `<p class="leise">Level ${erg.level + 1}${erg.name ? ": " + esc(erg.name) : ""} · ${erg.beeren} Beeren gesammelt</p>${erg.neu ? `<p class="freispiel-text">Level ${erg.level + 2} ist jetzt frei!</p>` : erg.geschafft && erg.level >= L.FINN_LEVEL - 1 ? `<p class="freispiel-text">Alle ${L.FINN_LEVEL} Level geschafft. Wahnsinn!</p>` : ""}` : `<p class="leise">${art === "sprung" ? `${erg.hoehe} m hoch, ` : ""}${erg.knochen} Knochen gesammelt</p>`}
      <div class="knopfzeile" style="justify-content:center">${geht ? `<button class="btn haupt" data-act="spiel-start" data-arg="${art}">Noch mal (${S.freispiele ? "Freispiel" : "1 Token"})</button>` : ""}<button class="btn" data-act="spielhalle">Spielhalle</button></div></div>`;
    if (kr) {
      if (kr.neuFrei) ui.kartLevel = kr.neuFrei.nr;
      const nochmal = S.freispiele ? "Freispiel" : "1 Token";
      el.innerHTML = `<div class="dialog" role="dialog" aria-label="Ergebnis">${KART.ergebnisHtml(erg, kr, "Knochen")}<p class="leise">${erg.punkte} Punkte${r.rekord ? ", neuer Rekord!" : `, Rekord: ${S.spiele.kart.best}`}</p>
        <div class="knopfzeile" style="justify-content:center">${geht && kr.neuFrei ? `<button class="btn haupt" data-act="spiel-start" data-arg="kart:${kr.neuFrei.nr}">Nächstes Level (${nochmal})</button>` : ""}${geht ? `<button class="btn${kr.neuFrei ? "" : " haupt"}" data-act="spiel-start" data-arg="kart:${erg.level}">Noch mal (${nochmal})</button>` : ""}<button class="btn" data-act="kart">Level wählen</button></div></div>`;
    }
    box.appendChild(el);
    spielCtrl = null;
    const hk = app.querySelector(".chips .tokens b"); if (hk) hk.textContent = S.tokens;
  }

  // ================= Eltern-Übersicht =================
  // Gesprächsstoff aus den Themen der letzten 7 Tage: Erklären festigt mehr als noch einmal lesen
  function elternFragen() {
    const out = [];
    for (const f of FAECHER) for (const th of f.themen) {
      if (!th.warum) continue;
      const last = L.fachTeile(f).filter((t) => t.thema === th.id).map((t) => L.teilStand(S, f.id, t.id).last || "").sort().pop();
      if (last && L.tageBis(last, heute()) < 7) out.push({ last, w: th.warum });
    }
    out.sort((a, b) => b.last.localeCompare(a.last));
    return out.length ? `<h2>Fragen fürs Abendessen</h2><p class="leise klein">Lass es dir erklären, ohne App. Wer erklärt, merkt es sich besser.</p><ul>${out.slice(0, 3).map((x) => `<li><b>${esc(x.w.frage)}</b><br><span class="leise">${esc(x.w.text)}</span></li>`).join("")}</ul>` : "";
  }
  function eltern() {
    const f = fach();
    const reiter = ui.reiter || "fortschritt";
    let inhalt = "";
    if (reiter === "fortschritt") {
      const wack = L.wackelt(S, f).slice(0, 20);
      const tage = []; for (let i = 6; i >= 0; i--) { const d = L.plusTage(heute(), -i); tage.push([d, Math.round(((S.tage[d] || {}).sek || 0) / 60)]); }
      const maxMin = Math.max(15, ...tage.map((x) => x[1]));
      const proben = (S.proben[f.id] || []).slice(-5).reverse();
      const missionen = Object.values(S.tage).filter((x) => x.mission).length;
      inhalt = `${f.camp ? elternKlausur(f) : ""}<h2>Bereitschaft je Thema</h2>
        ${f.themen.map((th) => { const b = L.bereitschaft(S, f, th.id); return `<div class="ergebnis"><span>${esc(th.name)}</span><span class="balken"><i style="width:${b}%"></i></span><b>${b} %</b></div>`; }).join("")}
        <p class="leise klein">100 % heißt: jeder Lernteil wurde an mindestens drei verschiedenen Tagen auf Anhieb richtig gelöst. An einem einzigen Tag geht es höchstens bis 50 %.</p>
        ${elternFragen()}
        <h2>Was noch wackelt</h2>
        ${wack.length ? `<ul class="wackel">${wack.map((t) => `<li>${esc(t.name)} <span class="leise">(${esc(themaName(f, t.thema))})</span></li>`).join("")}</ul>` : `<p class="leise">Gerade nichts. Prima!</p>`}
        <h2>Übungszeit der letzten 7 Tage</h2>
        <div class="tage-balken">${tage.map(([d, m]) => `<div><span style="height:${Math.round((100 * m) / maxMin)}%"></span><b>${m}</b><small>${["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"][new Date(d + "T12:00:00").getDay()]}</small></div>`).join("")}</div>
        <p class="leise klein">Minuten mit aktivem Üben. Tagesmissionen bisher: ${missionen}.</p>
        <h2>Forschen &amp; Basteln</h2>
        ${(() => { const a = L.auftraege(f).filter((x) => S.auftraege[x.id]); return a.length ? `<ul>${a.map((x) => `<li>${esc(x.titel)} <span class="leise">(${esc(S.auftraege[x.id])})</span></li>`).join("")}</ul>` : `<p class="leise">Noch keine Aufträge erledigt.</p>`; })()}
        <h2>Probe-Arbeiten</h2>
        ${proben.length ? `<ul>${proben.map((p) => `<li>${esc(datumKurz(p.datum))}: ${p.max ? `${p.punkte} von ${p.max} Punkten (${p.prozent} %)` : p.prozent + " %"}</li>`).join("")}</ul>` : `<p class="leise">Noch keine.</p>`}`;
    } else if (reiter === "plan") {
      const a = arbeitInfo(f);
      const liste = a.datum ? L.planListe(a.start && L.tageBis(a.start, heute()) >= 0 ? a.start : heute(), a.datum, L.planThemen(f).map((t) => t.id), f.camp) : [];
      const artName = { lernen: "Neu lernen", mix: "Gemischt üben", probe: "Probe-Arbeit", wiederholen: "Wiederholen", mut: "Tag der Arbeit", camp: "Klausur-Camp" };
      inhalt = `<h2>Nächste Arbeit</h2>
        <label>Titel <input id="arbeit-titel" class="eingabe klein" value="${esc((S.plan[f.id] || {}).titel || (f.arbeit && f.arbeit.titel) || "")}" placeholder="z. B. Biologie: Wirbeltiere"></label>
        <label>Datum <input id="arbeit-datum" type="date" class="eingabe klein" value="${esc(a.datum || "")}"></label>
        <button class="btn haupt" data-act="plan-speichern">Plan ab heute neu berechnen</button>
        ${liste.length ? `<h2>Plan bis zur Arbeit</h2><table class="plan"><tbody>${liste.map((e) => `<tr class="${e.datum === heute() ? "heute" : ""}"><td>${new Date(e.datum + "T12:00:00").toLocaleDateString("de-DE", { weekday: "short", day: "numeric", month: "numeric" })}</td><td>${artName[e.art] || e.art}</td><td>${e.art === "lernen" || e.art === "camp" ? esc(e.themen.map((id) => themaName(f, id)).join(", ")) : ""}</td></tr>`).join("")}</tbody></table>
        <p class="leise klein">Jeder Tag hat drei kurze Etappen (Aufwärmen, Neues, Festigen) mit Bewegungspause. Fehler kommen automatisch wieder.</p>` : `<p class="leise">Ohne Datum wird jeden Tag gemischt geübt.</p>`}`;
    } else if (reiter === "einst") {
      const e = S.einst;
      const sel = (id, werte, akt, fmt) => `<select id="${id}" class="eingabe klein" data-change="einst">${werte.map((w) => `<option value="${w}" ${w === akt ? "selected" : ""}>${fmt ? fmt(w) : w}</option>`).join("")}</select>`;
      const schalter = (id, an, text) => `<label class="schalter"><input type="checkbox" id="${id}" data-change="einst" ${an ? "checked" : ""}> ${text}</label>`;
      inhalt = `<h2>Üben</h2>
        <label>Aufgaben pro Etappe ${sel("e-etappe", [4, 5, 6, 8, 10], e.etappe)}</label>
        <p class="leise klein">Bei 6 Aufgaben dauert eine Etappe etwa 4 bis 5 Minuten, die Tagesmission mit Pausen rund 15 Minuten.</p>
        ${schalter("e-pause", e.pause, "Bewegungspause zwischen den Etappen")}
        <label>Dauer der Pause ${sel("e-pauseSek", [20, 30, 45, 60], e.pauseSek, (w) => w + " Sekunden")}</label>
        <label>Aufgaben in der Probe-Arbeit ${sel("e-probe", [8, 12, 16, 20], e.probeAnzahl)}</label>
        <label>Spielrunden pro Tag in der Spielhalle ${sel("e-spiele", [0, 2, 3, 5, 8, 12, 15, 20], e.spieleProTag, (w) => (w ? w + " Runden" : "Spielhalle aus"))}</label>
        <h2>Darstellung</h2>
        ${schalter("e-toene", e.toene, "Töne")}
        ${schalter("e-ruhig", e.ruhig, "Ruhiger Modus (kein Konfetti, keine hüpfenden Tiere)")}
        ${schalter("e-vorlesen", e.vorlesen, "Aufgaben automatisch vorlesen")}
        <h2>Namen</h2>
        <label>Name des Kindes <input id="e-name" class="eingabe klein" value="${esc(S.name)}" maxlength="20"></label>
        <label>Name des Tiers in der App <input id="e-tiername" class="eingabe klein" value="${esc(tierName())}" maxlength="20"></label>
        <label>Name eures Hundes zu Hause (für die Warum-Texte) <input id="e-hund" class="eingabe klein" value="${esc(S.hund)}" maxlength="20" placeholder="leer lassen: Name des App-Tiers, wenn es ein Hund ist"></label>
        <label>Tierart <select id="e-art" class="eingabe klein">${Object.keys(TIER.ARTEN).map((a) => `<option value="${a}" ${S.tier.art === a ? "selected" : ""}>${TIER.ARTEN[a].name}</option>`).join("")}</select></label>
        <button class="btn" data-act="namen-speichern">Namen speichern</button>
        <h2>Guthaben</h2>
        <p class="leise klein">Münzen und Spiel-Tokens von Hand eintragen, zum Beispiel nach einem Gerätewechsel. Der Lernfortschritt bleibt unverändert.</p>
        <label>Münzen <input id="e-muenzen" class="eingabe klein" inputmode="numeric" pattern="[0-9]*" autocomplete="off" value="${S.muenzen}"></label>
        <label>Tokens (höchstens 99) <input id="e-tokens" class="eingabe klein" inputmode="numeric" pattern="[0-9]*" autocomplete="off" value="${S.tokens}"></label>
        <button class="btn" data-act="guthaben-speichern">Guthaben speichern</button>
        ${FAECHER.length > 1 ? `<h2>Fach</h2>${FAECHER.map((x) => `<button class="btn${x === f ? " haupt" : ""}" data-act="fach" data-arg="${esc(x.id)}">${esc(x.icon)} ${esc(x.name)}</button>`).join(" ")}` : ""}`;
    } else {
      const lb = S.lastBackup ? new Date(S.lastBackup).toLocaleString("de-DE") : "noch keine";
      inhalt = `<h2>Sicherung</h2>
        <p>Der Spielstand liegt auf diesem iPad und wird dort doppelt gespeichert (zwei Kopien im Browser und eine in der Datenbank des Browsers). Speichern Sie trotzdem ab und zu eine Sicherungsdatei, am besten in «Dateien» oder iCloud. Mit «Sicherung laden» kommt alles zurück, auch auf einem anderen Gerät.</p>
        <p class="leise">Letzte Sicherungsdatei: ${esc(lb)}</p>
        <div class="knopfzeile"><button class="btn haupt" data-act="sicherung">Sicherung speichern</button><label class="btn" for="sicherung-datei" role="button" tabindex="0">Sicherung laden</label><input type="file" id="sicherung-datei" accept=".json,application/json" hidden></div>
        <h2>Sicherung als Text</h2>
        <p class="leise">Auf älteren iPads klappt das Speichern als Datei manchmal nicht. Dann den Spielstand als Text kopieren und zum Beispiel in einer Notiz einfügen. Zum Zurückholen den Text unten einfügen und «Aus Text laden» antippen.</p>
        <div class="knopfzeile"><button class="btn" data-act="text-kopieren">Als Text kopieren</button></div>
        ${ui.sicherText ? `<textarea id="sicher-text" class="eingabe text" readonly>${esc(ui.sicherText)}</textarea>` : ""}
        <textarea id="lade-text" class="eingabe text" placeholder="Hier den kopierten Text einfügen"></textarea>
        <div class="knopfzeile"><button class="btn" data-act="text-laden">Aus Text laden</button></div>
        <h2>Version</h2><p class="leise">Lernnest Version ${VER.n} vom ${esc(VER.date)}</p>
        <h2>Zurücksetzen</h2>
        ${ui.reset ? `<p><b>Wirklich alles löschen?</b> Münzen, Tier und Fortschritt sind dann weg. Vorher eine Sicherung speichern!</p><div class="knopfzeile"><button class="btn gefahr" data-act="reset-ja">Ja, alles löschen</button><button class="btn" data-act="reset-nein">Abbrechen</button></div>` : `<button class="btn" data-act="reset">Alles zurücksetzen …</button>`}`;
    }
    return `<header class="kopf"><h1 class="titel">Für Eltern</h1><button class="btn" data-act="heim">Zurück zur App</button></header>
      <main class="eltern">
      <nav class="reiter">${[["fortschritt", "Fortschritt"], ["plan", "Plan"], ["einst", "Einstellungen"], ["sicherung", "Sicherung"]].map(([id, n]) => `<button class="${reiter === id ? "aktiv" : ""}" data-act="eltern-reiter" data-arg="${id}">${n}</button>`).join("")}</nav>
      <section class="karte">${inhalt}</section></main>`;
  }

  // ================= Version oben =================
  function versionAnzeigen() {
    let el = document.getElementById("version");
    if (!el) { el = document.createElement("button"); el.id = "version"; el.type = "button"; document.body.insertBefore(el, app); el.onclick = () => { ui.sicherFrage = true; render(); }; }
    const alter = S.lastBackup ? (Date.now() - S.lastBackup) / 864e5 : null;
    el.textContent = `Version ${VER.n}` + (alter == null ? ", noch keine Sicherung" : alter > 7 ? `, Sicherung vor ${Math.floor(alter)} Tagen` : ", gesichert ✓");
    el.className = alter == null || alter > 7 ? "alt" : "";
    el.setAttribute("aria-label", el.textContent + ". Antippen: Sicherung speichern");
  }

  // ================= Zeichnen =================
  function render() {
    if (ui.ansicht !== "bewegung") clearInterval(pauseTimer);
    if (spielCtrl) { spielCtrl.stopp(); spielCtrl = null; }
    if (!FAECHER.length) { app.innerHTML = `<main class="mitte"><h1>Keine Inhalte gefunden.</h1></main>`; return; }
    if (!S.erstellt && ui.ansicht !== "willkommen") ui = startUi();
    let h = "";
    switch (ui.ansicht) {
      case "willkommen": h = willkommen(); break;
      case "start": h = start(); break;
      case "etappe-start": h = etappeStart(); break;
      case "runde": h = runde(); break;
      case "neu": h = neuSeite(); break;
      case "etappe-ende": h = etappeEnde(); break;
      case "bewegung": h = bewegung(); break;
      case "mission-ende": h = rundeEnde(true); break;
      case "runde-ende": h = rundeEnde(false); break;
      case "themen": h = themen(); break;
      case "karten": h = karten(); break;
      case "probe-start": h = probeStart(); break;
      case "probe": h = probe(); break;
      case "probe-ende": h = probeEnde(); break;
      case "probe-korrektur": h = probeKorrektur(); break;
      case "camp": h = campSeite(); break;
      case "station": h = stationSeite(); break;
      case "auftraege": h = auftraegeSeite(); break;
      case "erklaerung": h = erklaerungSeite(); break;
      case "erklaerungen": h = erklaerungenSeite(); break;
      case "spielhalle": h = spielhalle(); break;
      case "kart": h = kartSeite(); break;
      case "album": h = album(); break;
      // Ein Spiel startet nur nach dem Bezahlen mit einem Token, nie durch erneutes Zeichnen
      case "spiel": if (ui.spielNeu) h = spielSeite(); else if (ui.spielArt === "kart") { ui = { ansicht: "kart", kartLevel: ui.kartLevel }; h = kartSeite(); } else { ui = { ansicht: "spielhalle" }; h = spielhalle(); } break;
      case "tier": h = tierSeite(); break;
      case "eltern": h = eltern(); break;
      default: h = start();
    }
    if (ui.levelUp) h += `<div class="dialog-hinter"><div class="dialog levelup" role="dialog" aria-label="Level-Up"><p class="leise">Level-Up</p><div class="zahl">Level ${ui.levelUp.n}</div><p>Rang: <b>${esc(ui.levelUp.rang)}</b></p>${ui.levelUp.neu.length ? `<p>Neu freigeschaltet: ${esc(ui.levelUp.neu.join(", "))} (App-Design)</p>` : ""}<div class="knopfzeile" style="justify-content:center"><button class="btn haupt" data-act="levelup-zu">Weiter</button></div></div></div>`;
    if (ui.tor) h += `<div class="dialog-hinter"><div class="dialog" role="dialog" aria-label="Für Eltern"><h2>Für Eltern</h2><p>Halte den Knopf etwa zwei Sekunden gedrückt, bis er ganz gefüllt ist. Oder rechne:</p><p class="tor-aufgabe"><b>${ui.tor.a} × ${ui.tor.b} =</b> <input id="tor-eingabe" class="eingabe klein" inputmode="numeric" autocomplete="off" aria-label="Ergebnis"></p><div class="knopfzeile"><button class="btn haupt" data-act="tor-ok">Öffnen</button><button class="btn" data-act="tor-zu">Abbrechen</button></div></div></div>`;
    if (ui.hilfe) h += `<div class="dialog-hinter"><div class="dialog hilfe" role="dialog" aria-label="Die 4-Move-Combo"><h2>Die 4-Move-Combo</h2><ol class="moves-liste"><li><b>÷ Teilen:</b> Wie oft passt der Divisor hinein? Die Ziffer kommt ins Ergebnis.</li><li><b>× Mal:</b> Ziffer mal Divisor, darunter schreiben.</li><li><b>− Minus:</b> abziehen. Der Rest muss kleiner als der Divisor sein.</li><li><b>↓ Runter:</b> die nächste Ziffer herunterholen. Dann wieder von vorn.</li></ol><p class="merk">🧠 Tiger malen mit Rot: Teilen, Mal, Minus, Runter.</p><p class="leise klein">Passt der Divisor nicht hinein, kommt eine 0 ins Ergebnis.</p><div class="knopfzeile" style="justify-content:center"><button class="btn haupt" data-act="hilfe-zu">Alles klar</button></div></div></div>`;
    if (ui.sicherFrage) h += `<div class="dialog-hinter"><div class="dialog" role="dialog" aria-label="Sicherung"><h2>Spielstand sichern?</h2><p>Die Sicherungsdatei kannst du in «Dateien» ablegen. Damit geht nichts verloren.</p><div class="knopfzeile"><button class="btn haupt" data-act="sicherung">Sicherung speichern</button><button class="btn" data-act="dialog-zu">Abbrechen</button></div></div></div>`;
    document.body.classList.toggle("ruhig", !!S.einst.ruhig);
    document.documentElement.setAttribute("data-theme", S.theme || "nacht");
    app.innerHTML = mitHund(h, true);
    if (ui.ansicht === "spiel") spielStartenNachRender();
    versionAnzeigen();
    const inp = document.getElementById("eingabe"); if (inp && !inp.disabled && !("ontouchstart" in window)) inp.focus();
    const sd = document.getElementById("sicherung-datei"); if (sd) sd.onchange = () => { if (sd.files && sd.files[0]) sicherungLaden(sd.files[0]); };
    elternKnopf();
  }
  function vorlesen() {
    const R = ui.runde; if (!R || !R.task) return;
    const t = R.task;
    const teile = [[t.frage, "de"]];
    if (t.text) teile.push([t.text.replace(/___/g, "…"), t.textSprache || "de"]);
    if (t.art === "wahl" || t.art === "mehr") for (const o of t.optionen) teile.push([o, t.optionenSprache || "de"]);
    sprich(teile);
  }

  // Langer Druck öffnet die Eltern-Übersicht (Kinder tippen nur kurz)
  // Langer Druck öffnet die Eltern-Übersicht. Mit Touch-Ereignissen statt Pointer-Ereignissen, weil ältere iPads
  // diese nicht kennen und neuere einen langen Druck sonst als Textauswahl abbrechen. Die Füllung läuft per JavaScript.
  // Kurz getippt: kleine Rechenaufgabe für Erwachsene als zweiter Weg.
  function elternKnopf() {
    const b = document.getElementById("eltern-knopf"); if (!b) return;
    const fuell = b.querySelector(".fuell");
    const DAUER = TEST.elternMs || 1500;
    let start = 0, tmr = null, letzterTouch = 0, offen = false;
    const stopp = () => { clearInterval(tmr); tmr = null; b.classList.remove("drueckt"); if (fuell) fuell.style.width = "0"; };
    const schritt = () => {
      const p = Math.min(1, (Date.now() - start) / DAUER);
      if (fuell) fuell.style.width = Math.round(p * 100) + "%";
      if (p >= 1 && !offen) { offen = true; stopp(); gehe("eltern", { reiter: "fortschritt" }); }
    };
    const los = () => { if (tmr) return; start = Date.now(); offen = false; b.classList.add("drueckt"); tmr = setInterval(schritt, 40); };
    const loslassen = () => { const lief = tmr !== null; stopp(); if (lief && !offen) elternTor(); };
    b.addEventListener("touchstart", (e) => { e.preventDefault(); letzterTouch = Date.now(); los(); }, { passive: false });
    b.addEventListener("touchend", (e) => { e.preventDefault(); loslassen(); }, { passive: false });
    b.addEventListener("touchcancel", stopp);
    b.addEventListener("mousedown", (e) => { if (Date.now() - letzterTouch < 1500) return; e.preventDefault(); los(); });
    b.addEventListener("mouseup", () => { if (Date.now() - letzterTouch < 1500) return; loslassen(); });
    b.addEventListener("mouseleave", stopp);
    b.addEventListener("contextmenu", (e) => e.preventDefault());
    b.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); elternTor(); } });
  }
  function elternTor() {
    ui.tor = { a: 12 + (zufall() % 18), b: 12 + (zufall() % 18) };
    render();
    const i = document.getElementById("tor-eingabe"); if (i && !("ontouchstart" in window)) i.focus();
  }

  // ================= Aktionen =================
  function act(name, arg, el) {
    const R = ui.runde;
    switch (name) {
      // Willkommen
      case "w-name": { const v = (document.getElementById("name").value || "").trim(); if (!v) { toast("Schreib deinen Namen hinein."); return; } S.name = v.slice(0, 20); ui.schritt = 2; render(); return; }
      case "w-tier": ui.art = arg; render(); return;
      case "w-tier-ok": if (ui.art) { ui.schritt = 3; render(); } return;
      case "w-fertig": {
        const v = (document.getElementById("tiername").value || "").trim();
        S.tier = { art: ui.art, name: (v || TIER.ARTEN[ui.art].name).slice(0, 20) };
        S.erstellt = Date.now(); S.muenzen += 10; speichern();
        try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) { /* egal */ }
        gehe("start"); toast("10 Münzen zum Start."); return;
      }
      case "heim": clearInterval(pauseTimer); gehe("start"); return;
      case "fach": S.fach = arg; speichern(); gehe(ui.ansicht === "eltern" ? "eltern" : "start", ui.ansicht === "eltern" ? { reiter: "einst" } : null); return;
      // Mission und Runden
      case "mission": {
        const m = missionHeute();
        if (tag().mission) return starteRunde("bonus", [{ titel: "Bonus-Runde", art: "mix", themen: null, fach: m.haupt.f.id }], "Bonus-Runde");
        return starteRunde("mission", m.etappen);
      }
      // Klausur-Camp
      case "camp": { const f = (arg && fachById(arg)) || campFach(); if (!f || !f.camp) return; S.fach = f.id; if (L.campStarten(S, f.id, heute())) { gehe("camp"); konfetti(); ton(12); toast(`Willkommen im Camp! ${L.LOHN.campStart} Münzen und ${L.LOHN.campStartTokens} Tokens für dich.`); } else gehe("camp"); speichern(); return; }
      case "station": gehe("station", { thema: arg }); return;
      case "camp-zurueck": { const P = ui.runde; zeitBuchen(); speichern(); gehe("camp"); if (P && P.plan) toast("Gespeichert. Du kannst später weiterschreiben."); return; }
      case "camp-training": { const f = campFach(); S.fach = f.id; const neu = L.fachTeile(f).some((t) => t.thema === arg && L.teilStand(S, f.id, t.id).n === 0); return starteRunde("training", [{ titel: "Training", art: neu ? "neu" : "mix", themen: [arg], fach: f.id }], "Training: " + themaName(f, arg)); }
      case "check-los": { const f = campFach(); S.fach = f.id; return pruefungStarten(f, arg); }
      case "truhe": { const f = campFach(), lv = level(), r = L.campTruhe(S, f, heute()); if (!r) return; speichern(); ui = { ansicht: "camp", truhe: r }; pruefeLevelUp(lv); render(); window.scrollTo(0, 0); konfetti(); ton(12); return; }
      case "etappe-los": {
        if (!bereiteEtappe()) return;
        ui.runde.neu = neueKarten(ui.runde);
        if (!ui.runde.neu.length) return naechsteAufgabe();
        ui.ansicht = "neu"; render(); window.scrollTo(0, 0); return;
      }
      case "neu-los": naechsteAufgabe(); window.scrollTo(0, 0); return;
      case "geraten": if (R && R.status === "richtig" && !R.geraten && L.geraten(S, rf().id, R.task.teil)) { R.geraten = true; const x = (R.log || [])[R.log.length - 1]; if (x) x.ok = false; speichern(); render(); } return;
      case "naechste-etappe": clearInterval(pauseTimer); R.nr++; ui = { ansicht: "etappe-start", runde: R }; render(); return;
      case "bewegung": starteBewegung(); return;
      case "pause-runde": zeitBuchen(); speichern(); gehe("start"); return;
      case "themen": gehe("themen"); return;
      case "thema": return starteRunde("ueben", [{ titel: arg ? themaName(fach(), arg) : "Alles gemischt", art: arg && L.fachTeile(fach()).some((t) => t.thema === arg && L.teilStand(S, fach().id, t.id).n === 0) ? "neu" : "mix", themen: arg ? [arg] : null, fach: fach().id }], arg ? themaName(fach(), arg) : "Alles gemischt");
      case "kiste": { const n = (S.fehler[fach().id] || []).length; if (!n) return; return starteRunde("kiste", [{ titel: "Fehlerkiste", art: "kiste", themen: null, n: Math.min(10, n), fach: fach().id }], "Fehlerkiste"); }
      case "karten": gehe("karten", { thema: null }); return;
      case "auftraege": gehe("auftraege"); return;
      case "auftrag-fertig": { const lv = level(); if (L.auftragErledigt(S, arg, heute())) { speichern(); pruefeLevelUp(lv); render(); ton(12); plusAnzeigen("+" + L.LOHN.auftrag); toast(`Challenge geschafft: +${L.LOHN.auftrag} Münzen und ${L.LOHN.punkteAuftrag} XP.`); } return; }
      case "karten-thema": ui.thema = arg; render(); return;
      case "erklaerungen": gehe("erklaerungen"); return;
      case "erkl": { const [fid, thid] = String(arg).split(":"); const zurueck = ui; zeitBuchen(); ui = { ansicht: "erklaerung", fachId: fid, thema: thid, folie: 0, check: null, zurueck }; render(); window.scrollTo(0, 0); return; }
      case "erkl-weiter": ui.folie = (ui.folie || 0) + 1; ui.check = null; render(); window.scrollTo(0, 0); return;
      case "erkl-zurueck": ui.folie = Math.max(0, (ui.folie || 0) - 1); ui.check = null; render(); window.scrollTo(0, 0); return;
      case "erkl-check": {
        const { f, th, fo } = erklAktuell(); if (!fo || !fo.check) return;
        const C = ui.check || (ui.check = { falsch: [], ok: false });
        const o = checkOptionen(th, fo.check)[Number(arg)];
        if (o !== fo.check.antwort) { C.falsch.push(o); render(); return; }
        C.ok = true;
        const lv = level();
        if (!C.falsch.length && L.erklaerungGeschafft(S, erklKey(f, th), heute())) { const fk = faktor(f); C.xp = L.LOHN.punkteErklaerung * fk; C.muenzen = L.LOHN.erklaerung * fk; S.punkte += L.LOHN.punkteErklaerung * (fk - 1); S.muenzen += C.muenzen; speichern(); pruefeLevelUp(lv); konfetti(); plusAnzeigen("+" + C.xp + " XP"); }
        ton(12); render(); return;
      }
      case "erkl-fertig": { const z = ui.zurueck, lu = ui.levelUp; if (z && z.ansicht !== "start" && z.ansicht !== "erklaerung") { ui = z; ui.levelUp = lu || ui.levelUp; render(); window.scrollTo(0, 0); } else { gehe("start"); if (lu) { ui.levelUp = lu; render(); } } return; }
      case "erkl-vorlesen": { const { fo } = erklAktuell(); if (fo) sprich([fo.titel].concat(fo.text || []).concat(fo.check ? [fo.check.frage] : []).join(". ")); return; }
      case "sag": sprich(arg); return;
      case "sag-en": sprich([[arg, "en"]]); return;
      case "vorlesen": vorlesen(); return;
      case "tipp-zeigen": if (R) { R.tippOffen = true; render(); } return;
      case "weiter": naechsteAufgabe(); return;
      // Antworten
      case "waehle": {
        const t = R.task; const wert = t.art === "wahr" ? [true, false][Number(arg)] : t.optionen[Number(arg)];
        if (ui.ansicht === "probe") { R.antwort = wert; render(); return; }
        return pruefe(wert);
      }
      case "tippen-bild": {
        const ev = window.__letzterKlick; if (!ev || !el.getScreenCTM) return;
        let best = null;
        for (const g of el.querySelectorAll("[data-act=tippen]")) {
          const c = g.querySelector("circle"); const b = c.getBoundingClientRect();
          const d = Math.hypot(ev.clientX - (b.left + b.width / 2), ev.clientY - (b.top + b.height / 2));
          if (!best || d < best.d) best = { d, nr: g.getAttribute("data-arg") };
        }
        if (best && best.d <= 56) act("tippen", best.nr);
        return;
      }
      case "gitter": {
        const ev = window.__letzterKlick, t = R && R.task; if (!ev || !t || t.art !== "gitter" || (!ev.clientX && !ev.clientY)) return; // (0|0): mit der Tastatur ausgelöst
        const b = el.getBoundingClientRect(), p = L.FIG.gitterPunkt(t.g, (ev.clientX - b.left) / b.width, (ev.clientY - b.top) / b.height);
        const i = R.antwort.findIndex((x) => x && x[0] === p[0] && x[1] === p[1]);
        if (i >= 0) { if (!(R.fest || [])[i]) R.antwort[i] = null; }
        else { let j = R.antwort.indexOf(null); if (j < 0) for (let k = R.antwort.length - 1; k >= 0 && j < 0; k--) if (!(R.fest || [])[k]) j = k; if (j >= 0) R.antwort[j] = p; }
        render(); return;
      }
      case "selbst-zeigen": R.aufgedeckt = true; render(); return;
      case "haken": R.haken[Number(arg)] = !R.haken[Number(arg)]; render(); return;
      case "selbst": return selbstFertig(arg);
      case "papier-spaeter": {
        // Ohne Heft: eine andere Aufgabe aus demselben Thema, ohne Nachteil
        const f = rf(), th = R.task.thema, da = R.specs.map((x) => x.teil), frei = L.fachTeile(f).filter((x) => x.karte.typ !== "papier" && (R.etappen[R.nr].themen ? x.thema === th : true) && da.indexOf(x.id) < 0);
        if (frei.length) { const x = frei[zufall() % frei.length]; R.specs[R.i] = { teil: x.id, modus: L.modusFuerStufe(x.karte, L.teilStand(S, f.id, x.id).box), seed: zufall() }; R.i--; }
        else { R.specs.splice(R.i, 1); R.i--; R.anzahl = Math.max(1, R.anzahl - 1); }
        return naechsteAufgabe();
      }
      case "tippen": if (ui.ansicht === "probe") { R.antwort = Number(arg); render(); return; } return pruefe(Number(arg));
      case "mehr": { const o = R.task.optionen[Number(arg)]; const i = R.antwort.indexOf(o); if (i >= 0) R.antwort.splice(i, 1); else R.antwort.push(o); R.falsch = R.falsch.filter((x) => x !== o); render(); return; }
      case "reihe-rein": { const x = R.task.items[Number(arg)]; const i = R.antwort.indexOf(null); if (i >= 0) R.antwort[i] = x; render(); return; }
      case "reihe-raus": R.antwort[Number(arg)] = null; render(); return;
      case "paar-l": case "paar-r": {
        const t = R.task, seite = name === "paar-l" ? "l" : "r";
        const wert = seite === "l" ? t.links[Number(arg)] : t.rechts[Number(arg)];
        const verbinde = (l, r) => { for (const k of Object.keys(R.antwort)) if (R.antwort[k] === r) delete R.antwort[k]; R.antwort[l] = r; R.wahl = null; };
        if (R.wahl && R.wahl.seite !== seite) { if (seite === "l") verbinde(wert, R.wahl.wert); else verbinde(R.wahl.wert, wert); }
        else {
          // schon verbunden? Dann lösen und neu wählen
          if (seite === "l" && R.antwort[wert] != null) delete R.antwort[wert];
          if (seite === "r") for (const k of Object.keys(R.antwort)) if (R.antwort[k] === wert) delete R.antwort[k];
          R.wahl = R.wahl && R.wahl.seite === seite && R.wahl.wert === wert ? null : { seite, wert };
        }
        render(); return;
      }
      case "luecke": { const i = Number(arg); if (R.antwort[i]) R.antwort[i] = null; R.wahl = i; render(); return; }
      case "wort": {
        const w = R.task.bank[Number(arg)];
        let i = R.wahl != null && !R.antwort[R.wahl] ? R.wahl : R.antwort.indexOf(null);
        if (i < 0) return;
        R.antwort[i] = w; R.wahl = R.antwort.indexOf(null) >= 0 ? R.antwort.indexOf(null) : null; render(); return;
      }
      // Rechen-Werkstatt
      case "np": {
        const D = R && R.div; if (!D) return;
        const m = R.task.ablauf[D.pos];
        D.eingabe = (D.eingabe + arg).replace(/^0(?=\d)/, "").slice(0, 4);
        if (m.typ === "ziffer") return divEingabe(D.eingabe); // eine Ziffer: sofort prüfen
        render(); return;
      }
      case "np-weg": if (R && R.div) { R.div.eingabe = R.div.eingabe.slice(0, -1); render(); } return;
      case "np-ok": if (R && R.div && R.div.eingabe) divEingabe(R.div.eingabe); return;
      case "div-start": if (R && R.div) divEingabe(String(R.task.anfaenge[Number(arg)])); return;
      case "div-runter": if (R && R.div) divEingabe("runter"); return;
      case "div-hilfe": ui.hilfe = true; render(); return;
      case "hilfe-zu": ui.hilfe = false; render(); return;
      case "zeile": if (ui.ansicht === "probe") { R.antwort = arg; render(); return; } return pruefe(arg);
      case "pruefen": {
        const t = R.task;
        if (t.art === "schreiben" || t.art === "zahl") { const el2 = document.getElementById("eingabe"); R.antwort = el2 ? el2.value : ""; }
        if (t.art === "ergebnis") R.antwort = ergebnisLesen();
        if (t.art === "koord") R.antwort = koordLesen();
        return pruefe(t.art === "reihe" || t.art === "luecke" ? R.antwort.slice() : t.art === "paare" ? Object.assign({}, R.antwort) : R.antwort);
      }
      // Probe
      case "probe-start": gehe("probe-start"); return;
      case "probe-los": {
        if (hatPruefung(fach())) return pruefungStarten(fach(), null);
        const specs = L.buildProbe(fach(), S, { n: S.einst.probeAnzahl, seed: zufall() });
        ui = { ansicht: "probe", runde: { typ: "probe", specs, i: -1, ergebnisse: [], etappen: [{ titel: "Probe" }], nr: 0, fachId: fach().id } };
        probeNaechste(); return;
      }
      case "probe-weiter": probeAntwort(false); return;
      case "probe-skip": probeAntwort(true); return;
      case "probe-weitermachen": pruefungFortsetzen(); return;
      case "kor-haken": { const P = ui.runde; P.haken[Number(arg)] = !P.haken[Number(arg)]; render(); return; }
      case "kor": korrekturAntwort(arg); return;
      // Tier
      case "tier": gehe("tier", { reiter: "futter" }); return;
      case "tier-reiter": ui.reiter = arg; ui.freund = null; render(); return;
      case "freund": ui.freund = arg || null; render(); window.scrollTo(0, 0); return;
      case "einladen": {
        const r = L.einladen(S, arg, heute()); if (!r.ok) return;
        speichern(); ui.freund = arg; konfetti(); ton(12);
        tierReagiert("jubel", `${r.freund.name} ist da! Wuff!`, 2600); return;
      }
      case "besuch": S.besuch = arg && S.freunde[arg] ? arg : ""; speichern(); if (arg) tierReagiert("jubel", "Besuch! Wuff!", 1800); else render(); return;
      case "theme": { const t = L.THEMES.find((x) => x.id === arg); if (t && level() >= t.ab) { S.theme = t.id; speichern(); render(); } return; }
      case "streicheln": if (ui.ansicht === "start") { gehe("tier", { reiter: "futter" }); return; } tierReagiert("jubel", pick(["Wuff.", "Noch mal.", "Kraulen ist gut."]), 1500); return;
      case "raum": {
        // Der Hund läuft aus dem Bild und kommt im nächsten Raum von der anderen Seite herein
        if (ui.lauf) return;
        const schritt = arg === "-1" ? -1 : 1, still = matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (still) { L.wechsleRaum(S, schritt); speichern(); render(); return; }
        ui.lauf = schritt > 0 ? "raus-rechts" : "raus-links"; render();
        setTimeout(() => { L.wechsleRaum(S, schritt); speichern(); ui.lauf = schritt > 0 ? "rein-links" : "rein-rechts"; render();
          setTimeout(() => { ui.lauf = null; render(); }, 650); }, 600);
        return;
      }
      case "aufstellen": {
        const d = L.shopDing(arg); if (!d || !S.besitz.includes(d.id)) return;
        const wo = L.raumVon(S, d.id);
        L.stelle(S, d.id, wo === S.raum ? "" : S.raum); speichern(); render();
        tierReagiert(null, wo === S.raum ? `${d.name} ist weggeräumt.` : `${d.name} steht jetzt im ${raumName(S.raum)}.`, 1800);
        return;
      }
      case "kaufen": {
        const d = L.shopDing(arg); if (!d) return;
        if (L.SHOP.zubehoer.includes(d) && S.besitz.includes(d.id)) { L.anziehen(S, d.id); speichern(); render(); return; }
        const r = L.kaufe(S, arg);
        if (!r.ok) {
          if (r.grund === "muenzen") tierReagiert(null, `Dafür fehlen noch ${r.fehlt} Münzen. Die bekommst du beim Üben!`, 2600);
          if (r.grund === "bedingung") tierReagiert(null, `Noch gesperrt: ${r.bed.text}. Du hast ${r.bed.ist} von ${r.bed.soll}.`, 3000);
          return;
        }
        speichern();
        if (r.snack) tierReagiert(d.id === "wasser" ? "jubel" : "mampf", d.id === "wasser" ? "Schlabber." : pick(["Mmh.", "Lecker.", "Mehr davon."]), 2000);
        else tierReagiert("jubel", L.SHOP.zubehoer.includes(d) ? "Neuer Look." : "Neu im Zimmer.", 1800);
        return;
      }
      // Eltern
      case "eltern-reiter": ui.reiter = arg; ui.reset = false; render(); return;
      case "plan-speichern": {
        const f = fach();
        const d = document.getElementById("arbeit-datum").value, ti = document.getElementById("arbeit-titel").value.trim();
        S.plan[f.id] = { start: heute(), arbeit: L.gueltigesDatum(d) ? d : null, titel: ti.slice(0, 60) };
        speichern(); render(); toast("Plan gespeichert."); return;
      }
      case "namen-speichern": {
        const n = document.getElementById("e-name").value.trim(), tn = document.getElementById("e-tiername").value.trim(), art = document.getElementById("e-art").value;
        if (n) S.name = n.slice(0, 20);
        if (TIER.ARTEN[art]) S.tier.art = art;
        if (tn) S.tier.name = tn.slice(0, 20);
        S.hund = document.getElementById("e-hund").value.trim().slice(0, 20);
        speichern(); render(); toast("Gespeichert."); return;
      }
      case "guthaben-speichern": {
        const m = document.getElementById("e-muenzen").value.trim(), t = document.getElementById("e-tokens").value.trim();
        if (!/^\d{1,5}$/.test(m) || !/^\d{1,2}$/.test(t)) { toast("Bitte ganze Zahlen eintragen, Tokens höchstens 99."); return; }
        S.muenzen = Number(m); S.tokens = Number(t);
        speichern(); render(); toast(`Gespeichert: ${S.muenzen} Münzen und ${S.tokens} Tokens.`); return;
      }
      case "sicherung": ui.sicherFrage = false; sicherungSpeichern(); render(); return;
      case "text-kopieren": {
        ui.sicherText = JSON.stringify({ app: "lernnest", version: VER.n, gespeichert: new Date().toISOString(), stand: S });
        render();
        const ta = document.getElementById("sicher-text");
        let kopiert = false;
        try { ta.removeAttribute("readonly"); ta.focus(); ta.select(); ta.setSelectionRange(0, ta.value.length); kopiert = document.execCommand("copy"); ta.setAttribute("readonly", ""); ta.blur(); } catch (e) { /* dann von Hand kopieren */ }
        if (kopiert) { S.lastBackup = Date.now(); speichern(); }
        toast(kopiert ? "Kopiert. Jetzt in einer Notiz einfügen." : "Bitte den Text lange antippen und kopieren.");
        return;
      }
      case "text-laden": {
        const t = (document.getElementById("lade-text") || {}).value || "";
        try { sicherungAusText(t); } catch (e) { toast("Dieser Text ist keine Lernnest-Sicherung."); }
        return;
      }
      case "dialog-zu": ui.sicherFrage = false; render(); return;
      case "tor-zu": ui.tor = null; render(); return;
      case "levelup-zu": ui.levelUp = null; render(); return;
      case "spiel-weiter": { const o = app.querySelector(".spiel .spiel-ende"); if (o) o.remove(); if (spielCtrl) spielCtrl.pause(false); return; }
      case "spielhalle": gehe("spielhalle"); return;
      case "album": gehe("album"); return;
      case "zusatz": gehe("themen", { zusatz: true }); return;
      case "kart": gehe("kart", { kartLevel: ui.kartLevel }); return;
      case "kart-level": ui.kartLevel = Number(arg); render(); window.scrollTo(0, 0); return;
      case "kart-tor": if (KART.torSetzen(S.spiele.kart, arg)) { speichern(); render(); } return;
      case "spiel-start": { const [art, lv] = String(arg).split(":"); spielStarten(art, lv != null ? Number(lv) : ui.kartLevel); return; }
      case "spiel-abbrechen": if (spielCtrl) { ui.spielAbbruch = true; spielCtrl.ende(); } else gehe("spielhalle"); return;
      case "tor-ok": {
        const v = Number((document.getElementById("tor-eingabe") || {}).value);
        if (ui.tor && v === ui.tor.a * ui.tor.b) { ui.tor = null; gehe("eltern", { reiter: "fortschritt" }); }
        else { toast("Das stimmt leider nicht."); elternTor(); }
        return;
      }
      case "reset": ui.reset = true; render(); return;
      case "reset-nein": ui.reset = false; render(); return;
      case "reset-ja": {
        try { localStorage.setItem(VOR, JSON.stringify(S)); } catch (e) { /* egal */ }
        S = L.defaults(); speichern(); idbSchreiben(JSON.stringify(S)); ui = startUi(); render(); return;
      }
    }
  }
  // Genaue Fingerposition merken: Der Klick, den Safari danach selbst erzeugt, kann leicht verschoben sein
  let finger = null;
  document.addEventListener("touchend", (e) => { const t = e.changedTouches && e.changedTouches[0]; finger = t ? { clientX: t.clientX, clientY: t.clientY, zeit: Date.now() } : null; }, { passive: true });
  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-act]");
    if (!el || el.disabled) return;
    if (el.id === "eltern-knopf") return;
    e.preventDefault();
    const b = el.getBoundingClientRect(), f = finger && Date.now() - finger.zeit < 800 && finger.clientX >= b.left && finger.clientX <= b.right && finger.clientY >= b.top && finger.clientY <= b.bottom ? finger : e;
    finger = null;
    window.__letzterKlick = { clientX: f.clientX, clientY: f.clientY };
    act(el.getAttribute("data-act"), el.getAttribute("data-arg"), el);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Enter") return;
    const t = e.target;
    if (t && t.id === "eingabe" && document.getElementById("eingabe-y") && !document.getElementById("eingabe-y").value) { e.preventDefault(); document.getElementById("eingabe-y").focus(); return; }
    if (t && (t.id === "eingabe" || t.id === "eingabe-rest" || t.id === "eingabe-y")) { e.preventDefault(); act(ui.ansicht === "probe" ? "probe-weiter" : "pruefen"); }
    if (t && (t.id === "name")) { e.preventDefault(); act("w-name"); }
    if (t && (t.id === "tiername")) { e.preventDefault(); act("w-fertig"); }
    if (t && (t.id === "tor-eingabe")) { e.preventDefault(); act("tor-ok"); }
  });
  document.addEventListener("change", (e) => {
    const t = e.target;
    if (!t || t.getAttribute("data-change") !== "einst") return;
    const e2 = S.einst;
    if (t.id === "e-etappe") e2.etappe = Number(t.value);
    if (t.id === "e-pauseSek") e2.pauseSek = Number(t.value);
    if (t.id === "e-probe") e2.probeAnzahl = Number(t.value);
    if (t.id === "e-spiele") e2.spieleProTag = Number(t.value);
    if (t.id === "e-pause") e2.pause = t.checked;
    if (t.id === "e-toene") e2.toene = t.checked;
    if (t.id === "e-ruhig") e2.ruhig = t.checked;
    if (t.id === "e-vorlesen") e2.vorlesen = t.checked;
    S = L.migrate(S); speichern(); render();
  });
  // Eingabe in Schreibfeldern merken (für Neuzeichnen)
  function ergebnisLesen() { const q = document.getElementById("eingabe"), r = document.getElementById("eingabe-rest"); return { q: q ? q.value : "", r: r ? r.value : "" }; }
  document.addEventListener("input", (e) => {
    if (!e.target || !ui.runde || !ui.runde.task) return;
    if (ui.runde.task.art === "ergebnis" && (e.target.id === "eingabe" || e.target.id === "eingabe-rest")) ui.runde.antwort = ergebnisLesen();
    else if (ui.runde.task.art === "koord") { if (e.target.id === "eingabe" || e.target.id === "eingabe-y") ui.runde.antwort = koordLesen(); }
    else if (e.target.id === "eingabe") ui.runde.antwort = e.target.value;
  });
  // Tastatur in der Rechen-Werkstatt (am Computer oder mit iPad-Tastatur)
  document.addEventListener("keydown", (e) => {
    const R = ui.runde; if (ui.ansicht !== "runde" || !R || !R.div || e.target.tagName === "INPUT") return;
    const m = R.task.ablauf[R.div.pos]; if (!m) return;
    if (/^[0-9]$/.test(e.key) && m.typ !== "start" && m.typ !== "runter") { e.preventDefault(); act("np", e.key); }
    else if (e.key === "Backspace") { e.preventDefault(); act("np-weg"); }
    else if (e.key === "Enter") { e.preventDefault(); act(m.typ === "runter" ? "div-runter" : "np-ok"); }
  });

  // ================= Offline =================
  if ("serviceWorker" in navigator && location.protocol !== "file:" && !TEST.keinSW) navigator.serviceWorker.register("sw.js").catch(() => { /* ohne Offline weiter */ });

  // Für die Tests: lesender Zugriff
  window.__LN = { stand: () => S, ui: () => ui, aufgabe: () => (ui.runde ? ui.runde.task : null), version: VER, speichern, spiel: () => spielCtrl };
  render();
})();
