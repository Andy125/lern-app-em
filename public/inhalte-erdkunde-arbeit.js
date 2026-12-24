// Erdkunde, Vorbereitung auf die Klassenarbeit am 12. Januar 2027. Themen nach der Themenliste der Klasse:
// Planeten und Sonnensystem, Erde und Globus, Tag und Nacht, Kontinente und Ozeane, Himmelsrichtungen mit Kompass,
// Wegbeschreibung und Skizze, Gradnetz. Der Maßstab steht im Ordner, aber nicht auf der Liste: Zusatzaufgabe.
// Ergänzt das Fach aus inhalte-erdkunde.js um Stationen, Fähigkeiten («kann») und Prüfungsaufgaben («pruefung»).
// Aufgaben selbst geschrieben, Bilder selbst gezeichnet.
(function (root) {
  "use strict";
  const f = root.LN_FAECHER.find((x) => x.id === "erdkunde"), O = root.LN_ORT;
  const { txt, svg, gradSvg, rose, norden, ding } = O;
  const TEXT = "#2a2540", ORANGE = "#e5662a", LILA = "#4b3fb0", NACHT = "#1c1a3a";
  const viereck = (w, h, farbe) => `<rect width="${w}" height="${h}" rx="12" fill="${farbe || "#fffdf8"}"/>`;
  const schild = (x, y, t, o) => txt(x, y, t, Object.assign({ gr: 17 }, o || {}));

  // ---------- Bilder ----------
  const PLANETEN = [["Merkur", 118, 9, "#b7a99a"], ["Venus", 170, 14, "#e8c27a"], ["Erde", 226, 15, "#5aa9e6"], ["Mars", 280, 11, "#d9694a"], ["Jupiter", 354, 40, "#d8a878"], ["Saturn", 452, 32, "#e6cf98"], ["Uranus", 534, 21, "#9adbe0"], ["Neptun", 596, 20, "#4f78d8"]];
  function planeten(namen) {
    let s = viereck(640, 230, NACHT) + [[90, 30], [200, 200], [300, 24], [410, 210], [500, 26], [560, 196], [620, 60], [140, 190]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="#fff" opacity=".8"/>`).join("");
    s += `<circle cx="-70" cy="125" r="150" fill="#ffb52e"/><circle cx="-70" cy="125" r="138" fill="#ffcf5a"/>`;
    for (const [n, x, r, c] of PLANETEN) {
      if (n === "Saturn") s += `<ellipse cx="${x}" cy="125" rx="${r * 1.55}" ry="${r * 0.42}" fill="none" stroke="#cbb27a" stroke-width="6" transform="rotate(-14 ${x} 125)"/>`;
      s += `<circle cx="${x}" cy="125" r="${r}" fill="${c}"/>`;
      if (n === "Erde") s += `<path d="M${x - 8} 119 q6 -7 11 0 q-2 8 -8 7 z M${x + 2} 131 q6 -3 7 3 q-4 5 -7 -3z" fill="#5fae62"/>`;
      if (n === "Jupiter") s += `<path d="M${x - 38} 114 H${x + 38} M${x - 39} 130 H${x + 39} M${x - 34} 146 H${x + 34}" stroke="#b77f52" stroke-width="5" opacity=".7"/><ellipse cx="${x + 14}" cy="138" rx="9" ry="6" fill="#c0503a"/>`;
      if (n === "Saturn") s += `<path d="M${x - r * 1.5} ${125 + 13} A${r * 1.55} ${r * 0.42} -14 0 0 ${x + r * 1.5} ${125 - 11}" fill="none" stroke="#e9d6a4" stroke-width="6"/>`;
      if (namen) s += `<g transform="translate(${x} ${125 - r - 14}) rotate(-56)">${txt(0, 0, n, { anker: "start", gr: 16, farbe: "#fff", hof: false })}</g>`;
    }
    return s;
  }
  const bildPlaneten = svg(640, 230, planeten(true), "Die acht Planeten");
  const K = 23.5 * Math.PI / 180;
  // Globus mit schräger Erdachse
  function globus(namen) {
    let s = viereck(480, 340) + `<g transform="rotate(23.5 240 165)"><line x1="240" y1="8" x2="240" y2="322" stroke="${TEXT}" stroke-width="4" stroke-dasharray="9 6"/><circle cx="240" cy="165" r="118" fill="#CDE9F5" stroke="#8fbfd3" stroke-width="2.5"/><path d="M122 165 A118 34 0 0 1 358 165 A118 118 0 0 0 122 165Z" fill="#dff1d9" opacity=".8"/><path d="M122 165 A118 34 0 0 0 358 165" fill="none" stroke="#c0392b" stroke-width="4"/><path d="M122 165 A118 34 0 0 1 358 165" fill="none" stroke="#c0392b" stroke-width="2" stroke-dasharray="6 6"/><circle cx="240" cy="47" r="6" fill="${ORANGE}"/><circle cx="240" cy="283" r="6" fill="${ORANGE}"/></g>`;
    if (namen) s += schild(318, 62, "Nordpol", { anker: "start" }) + schild(170, 292, "Südpol", { anker: "end" }) + schild(372, 226, "Äquator", { anker: "start", farbe: "#c0392b" }) + schild(330, 24, "Erdachse", { anker: "start" }) + schild(222, 118, "Nordhalbkugel") + schild(246, 246, "Südhalbkugel");
    return s;
  }
  const bildGlobus = svg(480, 340, globus(true), "Der Globus");
  // Tag und Nacht: Sonne links, die Erde halb beleuchtet
  function tagnacht(namen) {
    let s = viereck(560, 300, NACHT) + `<circle cx="20" cy="150" r="74" fill="#ffcf5a"/>` + [70, 110, 150, 190, 230].map((y) => `<path d="M118 ${y} H268" stroke="#ffcf5a" stroke-width="4" opacity=".75"/><path d="M280 ${y} l-13 -6 v12 z" fill="#ffcf5a"/>`).join("");
    s += `<circle cx="400" cy="150" r="96" fill="#7cc4ee"/><path d="M362 96 q24 -20 38 0 q6 26 -14 40 q-26 2 -24 -40z M352 176 q22 -10 34 10 q-2 24 -18 26 q-18 -10 -16 -36z" fill="#6fb56f"/><path d="M400 54 A96 96 0 0 1 400 246 Z" fill="#0c0b20" opacity=".78"/>`;
    s += `<g transform="rotate(23.5 400 150)"><line x1="400" y1="30" x2="400" y2="270" stroke="#fff" stroke-width="3" stroke-dasharray="8 6"/></g>`;
    s += `<path d="M330 262 Q400 296 470 262" fill="none" stroke="${ORANGE}" stroke-width="5"/><path d="M478 256 l-4 18 l-13 -12 z" fill="${ORANGE}"/>`;
    const w = { farbe: "#fff", hof: false };
    if (namen) s += txt(42, 156, "Sonne", { gr: 18, hof: false }) + txt(350, 156, "Tag", { gr: 22, hof: false }) + txt(448, 156, "Nacht", Object.assign({ gr: 22 }, w)) + txt(470, 40, "Erdachse", Object.assign({ anker: "start", gr: 16 }, w)) + txt(486, 284, "dreht sich", { anker: "start", gr: 14, farbe: "#ffb08a", hof: false });
    return s;
  }
  const bildTagNacht = svg(560, 300, tagnacht(true), "Tag und Nacht");
  // Ein Jahr: vier Stellungen der Erde, die Achse zeigt immer in dieselbe Richtung
  const erde = (x, y, sonneVon) => { const w = { links: 180, rechts: 0, oben: 270, unten: 90 }[sonneVon]; return `<circle cx="${x}" cy="${y}" r="30" fill="#7cc4ee"/><g transform="rotate(${w} ${x} ${y})"><path d="M${x} ${y - 30} A30 30 0 0 0 ${x} ${y + 30} Z" fill="#0c0b20" opacity=".75"/></g><g transform="rotate(23.5 ${x} ${y})"><line x1="${x}" y1="${y - 44}" x2="${x}" y2="${y + 44}" stroke="${ORANGE}" stroke-width="3.4"/><line x1="${x - 29}" y1="${y}" x2="${x + 29}" y2="${y}" stroke="#c0392b" stroke-width="2.4"/><circle cx="${x}" cy="${y - 44}" r="4.5" fill="${ORANGE}"/></g>`; };
  function jahr(namen) {
    let s = viereck(640, 360) + `<ellipse cx="320" cy="180" rx="240" ry="112" fill="none" stroke="#b9b2d8" stroke-width="3" stroke-dasharray="4 7"/><circle cx="320" cy="180" r="36" fill="#ffcf5a" stroke="#ffb52e" stroke-width="5"/>`;
    // Pfeile in Umlaufrichtung (von Norden gesehen gegen den Uhrzeigersinn)
    s += [48, 132, 222, 318].map((w) => { const g = w * Math.PI / 180, x = 320 + 240 * Math.cos(g), y = 180 + 112 * Math.sin(g), t = Math.atan2(-112 * Math.cos(g), 240 * Math.sin(g)) * 180 / Math.PI; return `<path d="M13 0 L-9 9 V-9 Z" fill="#8C7BEA" transform="translate(${Math.round(x)} ${Math.round(y)}) rotate(${Math.round(t)})"/>`; }).join("");
    s += erde(80, 180, "rechts") + erde(320, 292, "oben") + erde(560, 180, "links") + erde(320, 68, "unten");
    if (namen) s += schild(80, 252, "21. Juni") + schild(80, 272, "Sommer im Norden", { gr: 13 }) + schild(400, 312, "23. September", { anker: "start" }) + schild(560, 252, "21. Dezember") + schild(560, 272, "Winter im Norden", { gr: 13 }) + schild(400, 60, "21. März", { anker: "start" });
    return s;
  }
  const bildJahr = svg(640, 360, jahr(true), "Die Erde auf ihrem Weg um die Sonne");
  // Gradnetz: links Meridiane, rechts Breitenkreise
  const inhalt = (s) => s.replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, "");
  const zweiGlobus = (zahlen) => viereck(640, 330) + `<g transform="translate(14 22) scale(.65)">${inhalt(gradSvg({ nur: "laenge", zahlen }))}</g><g transform="translate(340 22) scale(.65)">${inhalt(gradSvg({ nur: "breite", zahlen }))}</g>`;
  const bildNetz = svg(640, 370, `<rect width="640" height="370" rx="12" fill="#fffdf8"/>` + zweiGlobus(true).replace(/^<rect[^>]*>/, "") + schild(157, 340, "Meridiane", { farbe: LILA }) + txt(157, 360, "alle gleich lang, von Pol zu Pol", { gr: 13 }) + schild(483, 340, "Breitenkreise", { farbe: "#c0392b" }) + txt(483, 360, "verschieden lang, parallel zum Äquator", { gr: 13 }), "Meridiane und Breitenkreise");
  const bildPunkt = gradSvg({ punkte: [{ b: 40, l: -40, name: "P" }], mehr: "" });
  const bildRose = svg(400, 340, viereck(400, 340) + rose(200, 170, 118, { namen: [0, 1, 2, 3, 4, 5, 6, 7], gr: 22 }), "Windrose mit acht Himmelsrichtungen");
  // Kartenzeichen
  const laub = (x, y) => `<circle cx="${x}" cy="${y - 7}" r="8.5" fill="#8ccf7e" stroke="#2f6b3b" stroke-width="2"/><path d="M${x} ${y + 2} v8" stroke="#6d5a48" stroke-width="3"/>`;
  const nadel = (x, y) => `<path d="M${x} ${y - 17} L${x + 9} ${y + 4} H${x - 9} Z" fill="#4d9a5b" stroke="#2f6b3b" stroke-width="2"/><path d="M${x} ${y + 4} v6" stroke="#6d5a48" stroke-width="3"/>`;
  function zeichen() {
    let s = viereck(640, 360, "#f4f7e6");
    s += `<path d="M0 214 Q170 190 330 214 T640 200" fill="none" stroke="#8fd0ea" stroke-width="18"/>`;
    s += `<path d="M250 0 V360" stroke="#6b6784" stroke-width="20"/><path d="M250 0 V360" stroke="#fff" stroke-width="14"/><rect x="236" y="192" width="28" height="36" fill="#a9825a" stroke="#6d5a48" stroke-width="2"/>`;
    s += `<path d="M0 108 L640 62" stroke="${TEXT}" stroke-width="7"/><path d="M0 108 L640 62" stroke="#fff" stroke-width="3.4" stroke-dasharray="16 16"/>`;
    s += [[50, 40], [80, 52], [106, 34], [138, 50]].map((p) => laub(p[0], p[1])).join("") + [[440, 268], [470, 286], [500, 264], [456, 316], [494, 322]].map((p) => nadel(p[0], p[1])).join("");
    s += ding("kirche", 120, 290, false) + `<path d="M344 286 q6 -13 28 -11 q30 -4 32 11 q-2 14 -30 13 q-28 2 -30 -13z" fill="#8fd0ea" stroke="#3d8fb3" stroke-width="2"/>`;
    s += [[560, 130], [582, 142], [600, 124], [540, 148], [574, 158], [610, 152]].map(([x, y]) => `<path d="M${x - 5} ${y - 7} L${x} ${y} L${x + 5} ${y - 7} M${x} ${y} v6" stroke="#5b8f3a" stroke-width="2.2" fill="none"/>`).join("");
    return s;
  }

  // ---------- Neue Stationen ----------
  const planetenThema = {
    id: "planeten", name: "Planeten und Sonnensystem", icon: "🚀",
    warum: { frage: "Warum könntest du mit {hund3} nicht auf dem Jupiter Gassi gehen?", text: "Weil der Jupiter gar keinen Boden hat. Er ist ein Gasriese, eine riesige Kugel aus Gas. Stehen kann man nur auf den vier Steinplaneten, und leben nur auf der Erde. Wer unser Sonnensystem kennt, versteht, warum unser Planet so besonders ist." },
    fakten: ["Auf der Venus ist es mit rund 465 Grad heißer als auf dem Merkur, obwohl der Merkur näher an der Sonne ist. Schuld ist die dicke Lufthülle.", "Im Jupiter hätte die Erde mehr als 1300 Mal Platz.", "Ein Jahr auf dem Neptun dauert fast 165 Erdenjahre. Dort hätte noch nie ein Mensch Geburtstag gefeiert.", "Ein Jahr auf dem Merkur dauert nur 88 Tage. Du hättest dort viermal im Jahr Geburtstag."],
    kann: [{ id: "p1", text: "Die acht Planeten in der richtigen Reihenfolge nennen" }, { id: "p2", text: "Steinplaneten und Gasriesen unterscheiden" }, { id: "p3", text: "Sonne, Mond und Erde beschreiben" }],
    pruefung: [{ k: "pl-reihe", m: "reihe", p: 4, a: true }, { k: "pl-bild#6", m: "bild-schreiben", p: 1 }, { k: "pl-art#4", m: "gruppe-antippen", p: 2, a: true }, { k: "pl-mond-licht", m: "frage-wahl", p: 1 }, { k: "pl-erkl-planet", m: "erklaere", p: 4 }],
    erklaerung: [
      { titel: "Acht Planeten", bild: bildPlaneten, text: ["Um die Sonne kreisen acht Planeten. Von innen nach außen: Merkur, Venus, Erde, Mars, Jupiter, Saturn, Uranus, Neptun.", "Euer Merksatz: «Mein Vater erklärt mir jeden Sonntag unseren Nachthimmel.» Die Anfangsbuchstaben sind die Planeten."] },
      { titel: "Stein oder Gas?", text: ["Die vier inneren Planeten sind Steinplaneten: Merkur, Venus, Erde und Mars. Sie sind klein und haben einen festen Boden.", "Die vier äußeren sind Gasriesen: Jupiter, Saturn, Uranus und Neptun. Sie sind riesig und haben keine feste Oberfläche. Der größte ist der Jupiter."] },
      { titel: "Stern, Planet, Mond", text: ["Die Sonne ist ein Stern: Sie leuchtet selbst. Sie besteht vor allem aus Wasserstoff.", "Ein Planet kreist um einen Stern und leuchtet nicht selbst. Ein Mond kreist um einen Planeten.", "Unser Mond leuchtet auch nicht selbst. Wir sehen ihn, weil die Sonne ihn anstrahlt."] },
      { titel: "Einschläge und Ringe", text: ["Krater entstehen, wenn Gesteinsbrocken aus dem All einschlagen, zum Beispiel Meteoriten oder Kometen.", "Die Ringe des Saturn bestehen aus Staub, Gestein und Eisbrocken.", "Der erste Mensch auf dem Mond war 1969 Neil Armstrong mit der Mission Apollo 11."] },
      { titel: "Check", check: { frage: "Welcher Planet kommt direkt nach dem Mars?", antwort: "Jupiter", falsch: ["Saturn", "Erde"], erklaerung: "«Mein Vater erklärt mir jeden Sonntag …»: mir ist Mars, jeden ist Jupiter." } },
    ],
    karten: [
      { typ: "bild", id: "pl-bild", kann: "p1", titel: "Die acht Planeten, links ist die Sonne", viewBox: "0 0 640 230", svg: planeten(false), marken: PLANETEN.map(([n, x, r], i) => ({ nr: i + 1, x, y: i % 2 ? 200 : 40, begriff: n })), merk: "Mein Vater erklärt mir jeden Sonntag unseren Nachthimmel: Merkur, Venus, Erde, Mars, Jupiter, Saturn, Uranus, Neptun." },
      { typ: "reihe", id: "pl-reihe", kann: "p1", titel: "Bring die Planeten in die richtige Reihenfolge. Fang bei der Sonne an.", schritte: ["Merkur", "Venus", "Erde", "Mars", "Jupiter", "Saturn", "Uranus", "Neptun"], tipp: "Mein Vater erklärt mir jeden Sonntag unseren Nachthimmel.", merk: "Mein Vater erklärt mir jeden Sonntag unseren Nachthimmel." },
      { typ: "gruppen", id: "pl-art", kann: "p2", frageWahl: "Steinplanet oder Gasriese?", frageAntippen: "Tippe alle an, die dazugehören:", gruppen: { "Steinplaneten": ["Merkur", "Venus", "Erde", "Mars"], "Gasriesen": ["Jupiter", "Saturn", "Uranus", "Neptun"] }, tipp: "Die vier inneren sind klein und fest, die vier äußeren riesig und aus Gas." },
      { typ: "zahl", id: "pl-acht", kann: "p1", frage: "Wie viele Planeten kreisen um die Sonne?", antwort: 8, tipp: "Zähl die Wörter im Merksatz: Mein Vater erklärt mir …" },
      { typ: "frage", id: "pl-groesster", kann: "p2", frage: "Wie heißt der größte Planet?", antwort: "Jupiter", falsch: ["Saturn", "Erde", "Neptun"], schreiben: true, merk: "Jupiter ist der Jumbo unter den Planeten." },
      { typ: "frage", id: "pl-naechster", kann: "p1", frage: "Welcher Planet ist der Sonne am nächsten?", antwort: "Merkur", falsch: ["Venus", "Mars", "Erde"], schreiben: true },
      { typ: "frage", id: "pl-fernster", kann: "p1", frage: "Welcher Planet ist am weitesten von der Sonne entfernt?", antwort: "Neptun", falsch: ["Uranus", "Saturn", "Jupiter"], erklaerung: "Neptun ist der achte Planet. Weil er so weit weg ist, ist er eisig kalt." },
      { typ: "frage", id: "pl-ringe", kann: "p2", frage: "Welcher Planet ist berühmt für seine auffälligen Ringe?", antwort: "Saturn", falsch: ["Mars", "Venus", "Merkur"], erklaerung: "Die Ringe des Saturn bestehen aus Staub, Gestein und Eisbrocken." },
      { typ: "begriff", id: "pl-stern", kann: "p3", begriff: "der Stern", bedeutung: "Ein riesiger, heißer Himmelskörper, der selbst leuchtet. Unsere Sonne ist einer." },
      { typ: "begriff", id: "pl-planet", kann: "p3", begriff: "der Planet", bedeutung: "Ein großer, runder Himmelskörper, der um eine Sonne kreist und nicht selbst leuchtet." },
      { typ: "begriff", id: "pl-mond", kann: "p3", begriff: "der Mond", bedeutung: "Ein Himmelskörper, der um einen Planeten kreist. Die Erde hat genau einen davon." },
      { typ: "begriff", id: "pl-system", kann: "p3", begriff: "das Sonnensystem", bedeutung: "Die Sonne mit allem, was um sie kreist: acht Planeten, ihre Monde und viele kleinere Brocken." },
      { typ: "frage", id: "pl-mond-licht", kann: "p3", frage: "Warum leuchtet der Mond?", antwort: "Weil die Sonne ihn anstrahlt", falsch: ["Weil er innen glüht", "Weil die Erde ihn anleuchtet", "Weil er ein kleiner Stern ist"] },
      { typ: "frage", id: "pl-sonne-stoff", kann: "p3", frage: "Woraus besteht die Sonne hauptsächlich?", antwort: "aus Wasserstoff", falsch: ["aus Sauerstoff", "aus Gestein", "aus Feuer und Holz"] },
      { typ: "frage", id: "pl-krater", kann: "p3", frage: "Wodurch sind die Krater auf vielen Himmelskörpern entstanden?", antwort: "durch Einschläge von Meteoriten", falsch: ["durch Regen und Wind", "durch Astronauten", "durch Erdbeben auf der Sonne"] },
      { typ: "frage", id: "pl-armstrong", kann: "p3", frage: "Wer betrat 1969 als erster Mensch den Mond?", antwort: "Neil Armstrong", falsch: ["Alexander Gerst", "Albert Einstein", "Juri Gagarin"], erklaerung: "Neil Armstrong landete mit der Mission Apollo 11. Juri Gagarin war 1961 der erste Mensch im Weltall." },
      { typ: "wahr", id: "pl-sonne-planet", kann: "p3", satz: "Die Sonne ist der größte Planet in unserem Sonnensystem.", wahr: false, korrektur: "Die Sonne ist gar kein Planet, sondern ein Stern. Der größte Planet ist der Jupiter." },
      { typ: "wahr", id: "pl-wasser", kann: "p3", satz: "Etwa 71 Prozent der Erdoberfläche sind mit Wasser bedeckt.", wahr: true, erklaerung: "Stimmt. Darum sieht die Erde aus dem All blau aus." },
      { typ: "luecke", id: "pl-luecke", kann: "p2", text: "Merkur, Venus, Erde und Mars sind {Steinplaneten}. Jupiter, Saturn, Uranus und Neptun sind {Gasriesen}. Alle kreisen um die {Sonne}.", extra: ["Monde", "Erde"] },
      { typ: "erklaere", id: "pl-erkl-planet", kann: "p3", titel: "Erkläre: Stern, Planet und Mond", frage: "Erkläre den Unterschied zwischen einem Stern, einem Planeten und einem Mond. Nenne je ein Beispiel.", punkte: ["Ein Stern leuchtet selbst, zum Beispiel die Sonne.", "Ein Planet kreist um einen Stern, zum Beispiel die Erde.", "Ein Mond kreist um einen Planeten, zum Beispiel unser Mond.", "Planeten und Monde leuchten nicht selbst, sie werden angestrahlt."], muster: "Ein Stern ist sehr heiß und leuchtet selbst, zum Beispiel die Sonne. Ein Planet kreist um einen Stern, zum Beispiel die Erde. Ein Mond kreist um einen Planeten, so wie unser Mond um die Erde. Planeten und Monde leuchten nicht selbst. Wir sehen sie, weil die Sonne sie anstrahlt." },
      { typ: "auftrag", id: "pl-a-knete", art: "basteln", titel: "Sonnensystem aus Knete", text: "Forme die acht Planeten aus Ofenknete. Merkur wie eine Linse, Venus und Erde wie Erbsen, Mars etwas kleiner, Jupiter wie eine große Mandarine, Saturn mit Ring. Leg sie in der richtigen Reihenfolge auf eine lange Papierrolle." },
      { typ: "auftrag", id: "pl-a-laufen", art: "bewegen", titel: "Planeten-Hüpfen", text: "Leg acht Zettel mit den Planeten in einer Reihe aus. Hüpf von Planet zu Planet und sag dabei laut den Merksatz: Mein, Vater, erklärt … Schaffst du es auch rückwärts von Neptun bis Merkur?" },
    ],
  };
  const tagThema = {
    id: "tagnacht", name: "Tag, Nacht und Jahreszeiten", icon: "🌗",
    warum: { frage: "Wenn {hund} nachts schläft, wo spielen Hunde gerade in der Sonne?", text: "Auf der anderen Seite der Erde, zum Beispiel in Australien oder am Pazifik. Die Sonne kann immer nur eine Hälfte der Erdkugel beleuchten. Weil sich die Erde dreht, kommt jeder einmal am Tag dran." },
    fakten: ["Am Äquator bewegst du dich mit der Erde rund 1670 Kilometer in der Stunde. Du merkst nichts davon, weil sich alles mitdreht.", "Auf dem Weg um die Sonne rast die Erde mit etwa 30 Kilometern in der Sekunde durchs All.", "Im Januar ist die Erde der Sonne sogar etwas näher als im Juli. Die Jahreszeiten kommen also nicht vom Abstand, sondern von der schrägen Achse."],
    kann: [{ id: "t1", text: "Erklären, wie Tag und Nacht entstehen" }, { id: "t2", text: "Erdrotation und Erdrevolution unterscheiden" }, { id: "t3", text: "Erklären, warum es Jahreszeiten gibt" }],
    pruefung: [{ k: "tn-erkl-tag", m: "erklaere", p: 4, a: true }, { k: "tn-luecke", m: "luecke", p: 3, a: true }, { k: "tn-jahr#1", m: "bild-wahl", p: 1 }, { k: "tn-paare#0", m: "paare", p: 2 }, { k: "tn-abstand", m: "wahr", p: 1 }],
    erklaerung: [
      { titel: "Tag und Nacht", bild: bildTagNacht, text: ["Die Sonne beleuchtet immer nur die Hälfte der Erde, die ihr zugewandt ist. Dort ist Tag. Auf der abgewandten Hälfte ist Nacht.", "Die Erde dreht sich in 24 Stunden einmal um ihre eigene Achse. Darum wechseln sich Tag und Nacht ab."] },
      { titel: "Rotation: um sich selbst", text: ["Die Drehung der Erde um sich selbst heißt Erdrotation. Sie dauert 24 Stunden, also einen Tag.", "Die Erde dreht sich von Westen nach Osten. Deshalb sehen wir die Sonne im Osten aufgehen.", "Eselsbrücke: Rotation wie ein rotierender Kreisel. Er dreht sich um sich selbst."] },
      { titel: "Revolution: um die Sonne", bild: bildJahr, text: ["Die Bewegung der Erde um die Sonne heißt Erdrevolution. Sie dauert rund 365 Tage, also ein Jahr.", "Eselsbrücke: Bei der Revolution geht es in einer großen Runde um die Sonne, einmal im Jahr."] },
      { titel: "Warum gibt es Jahreszeiten?", text: ["Die Erdachse steht schräg, und sie zeigt das ganze Jahr in dieselbe Richtung.", "Am 21. Juni ist die Nordhalbkugel zur Sonne geneigt. Die Strahlen fallen steil ein: Sommer bei uns.", "Am 21. Dezember ist die Südhalbkugel zur Sonne geneigt: Sommer in Australien, Winter bei uns. Am 21. März und am 23. September bekommen beide Hälften gleich viel."] },
      { titel: "Check", check: { frage: "Wodurch entstehen Tag und Nacht?", antwort: "Die Erde dreht sich um sich selbst", falsch: ["Die Erde kreist um die Sonne", "Die Sonne kreist um die Erde"], erklaerung: "Das ist die Erdrotation, 24 Stunden. Die Runde um die Sonne dauert ein ganzes Jahr." } },
    ],
    karten: [
      { typ: "bild", id: "tn-bild", kann: "t1", titel: "Wie Tag und Nacht entstehen", viewBox: "0 0 560 300", svg: tagnacht(false), marken: [{ nr: 1, x: 40, y: 150, begriff: "die Sonne" }, { nr: 2, x: 340, y: 150, begriff: "die Tagseite", auch: ["Tag"] }, { nr: 3, x: 452, y: 150, begriff: "die Nachtseite", auch: ["Nacht"] }, { nr: 4, x: 456, y: 34, begriff: "die Erdachse" }, { nr: 5, x: 400, y: 280, begriff: "die Erdrotation" }], merk: "Wo die Sonnenstrahlen hinkommen, ist Tag. Der orange Pfeil zeigt die Drehung." },
      { typ: "begriff", id: "tn-rotation", kann: "t2", begriff: "die Erdrotation", bedeutung: "Die Drehung der Erde um sich selbst. Sie dauert 24 Stunden.", merk: "Rotation wie ein Kreisel: um sich selbst." },
      { typ: "begriff", id: "tn-revolution", kann: "t2", begriff: "die Erdrevolution", bedeutung: "Die Bewegung der Erde um die Sonne. Sie dauert ein Jahr.", merk: "Revolution: die große Runde um die Sonne." },
      { typ: "begriff", id: "tn-achse", kann: "t3", begriff: "die Erdachse", bedeutung: "Gedachte Linie vom Nordpol durch den Erdmittelpunkt zum Südpol. Um sie dreht sich die Erde. Sie steht schräg." },
      { typ: "paare", id: "tn-paare", kann: "t2", titel: "Was gehört zusammen?", paare: [["Erdrotation", "Tag und Nacht"], ["Erdrevolution", "ein ganzes Jahr"], ["schräge Erdachse", "Jahreszeiten"], ["Tagseite", "der Sonne zugewandt"], ["Nachtseite", "von der Sonne abgewandt"]] },
      { typ: "luecke", id: "tn-luecke", kann: "t2", text: "In {24 Stunden} dreht sich die Erde einmal um sich selbst. Das heißt {Erdrotation}. In {365 Tagen} läuft sie einmal um die Sonne. Das heißt {Erdrevolution}. Weil die Erdachse {schräg} steht, gibt es {Jahreszeiten}.", extra: ["senkrecht", "12 Stunden"] },
      { typ: "bild", id: "tn-jahr", kann: "t3", titel: "Ein Jahr um die Sonne: An welchem Datum steht die Erde hier?", viewBox: "0 0 640 360", svg: jahr(false), marken: [{ nr: 1, x: 80, y: 252, begriff: "21. Juni", auch: ["21.6.", "21.06."] }, { nr: 2, x: 392, y: 306, begriff: "23. September", auch: ["23.9.", "23.09."] }, { nr: 3, x: 560, y: 252, begriff: "21. Dezember", auch: ["21.12."] }, { nr: 4, x: 392, y: 54, begriff: "21. März", auch: ["21.3.", "21.03."] }], merk: "Schau auf den Nordpol (oranger Punkt). Zeigt er zur Sonne, ist bei uns Sommer: 21. Juni. Danach geht es in Pfeilrichtung weiter: September, Dezember, März." },
      { typ: "gruppen", id: "tn-strahlen", kann: "t3", frageWahl: "Wo fallen die Sonnenstrahlen dann steil ein?", frageAntippen: "Tippe alles an, was passt zu:", gruppen: { "Nordhalbkugel zur Sonne geneigt": ["21. Juni", "Sommer in Deutschland", "Winter in Australien"], "Südhalbkugel zur Sonne geneigt": ["21. Dezember", "Winter in Deutschland", "Sommer in Australien"] } },
      { typ: "zahl", id: "tn-24", kann: "t2", frage: "Wie viele Stunden braucht die Erde für eine Drehung um sich selbst?", antwort: 24, einheit: "Stunden" },
      { typ: "zahl", id: "tn-365", kann: "t2", frage: "Wie viele Tage braucht die Erde ungefähr für eine Runde um die Sonne?", antwort: 365, einheit: "Tage", toleranz: 1 },
      { typ: "frage", id: "tn-osten", kann: "t1", frage: "In welche Richtung dreht sich die Erde?", antwort: "von Westen nach Osten", falsch: ["von Osten nach Westen", "von Norden nach Süden"], erklaerung: "Weil wir uns nach Osten drehen, taucht die Sonne im Osten zuerst auf." },
      { typ: "wahr", id: "tn-sonne", kann: "t1", satz: "Tag und Nacht entstehen, weil die Sonne um die Erde kreist.", wahr: false, korrektur: "Das sieht nur so aus. In Wirklichkeit dreht sich die Erde um sich selbst." },
      { typ: "wahr", id: "tn-abstand", kann: "t3", satz: "Im Sommer ist es warm, weil die Erde dann näher an der Sonne ist.", wahr: false, korrektur: "Der Abstand ist nicht der Grund. Weil die Erdachse schräg steht, fallen die Strahlen im Sommer steiler ein und die Tage sind länger." },
      { typ: "erklaere", id: "tn-erkl-tag", kann: "t1", titel: "Erkläre: Tag und Nacht", frage: "Erkläre, wie Tag und Nacht entstehen.", punkte: ["Die Erde dreht sich um sich selbst (Erdrotation).", "Eine Drehung dauert 24 Stunden.", "Die Sonne beleuchtet immer nur eine Hälfte der Erde.", "Auf der Seite zur Sonne ist Tag, auf der abgewandten Seite Nacht."], muster: "Die Erde dreht sich in 24 Stunden einmal um sich selbst. Das nennt man Erdrotation. Die Sonne kann immer nur eine Hälfte der Erdkugel beleuchten. Auf der Seite, die zur Sonne zeigt, ist Tag. Auf der abgewandten Seite ist Nacht. Weil sich die Erde weiterdreht, wechseln sich Tag und Nacht ab." },
      { typ: "erklaere", id: "tn-erkl-jahr", kann: "t3", titel: "Erkläre: Jahreszeiten", frage: "Erkläre, warum es bei uns im Juni wärmer ist als im Dezember.", punkte: ["Die Erdachse steht schräg.", "Die Erde kreist in einem Jahr um die Sonne (Erdrevolution).", "Im Juni ist die Nordhalbkugel zur Sonne geneigt, die Strahlen fallen steil ein.", "Im Dezember ist sie von der Sonne weg geneigt, die Strahlen fallen flach ein."], muster: "Die Erde kreist in einem Jahr um die Sonne, und ihre Achse steht dabei schräg. Im Juni ist die Nordhalbkugel zur Sonne geneigt. Die Strahlen fallen steil ein, deshalb ist es warm. Im Dezember ist die Nordhalbkugel von der Sonne weg geneigt. Dann fallen die Strahlen flach ein, und es ist kalt." },
      { typ: "auftrag", id: "tn-a-lampe", art: "forschen", titel: "Tag und Nacht im Zimmer", text: "Mach das Zimmer dunkel. Eine Taschenlampe ist die Sonne, ein Ball die Erde. Kleb einen Punkt für Deutschland auf den Ball und dreh ihn langsam nach rechts. Wann geht für den Punkt die Sonne auf, wann geht sie unter? Erklär es jemandem." },
      { typ: "auftrag", id: "tn-a-tanz", art: "bewegen", titel: "Rotation und Revolution tanzen", text: "Stell einen Stuhl als Sonne in die Mitte. Dreh dich um dich selbst und ruf «Rotation, ein Tag!». Dann geh einmal um den Stuhl herum und ruf «Revolution, ein Jahr!». Schaffst du beides gleichzeitig, ohne dass dir schwindelig wird?" },
    ],
  };
  const richtungThema = {
    id: "orientieren", name: "Himmelsrichtungen und Wegskizze", icon: "🧭",
    warum: { frage: "Ihr habt euch mit {hund3} im Wald verlaufen. Wie kommt ihr wieder heim?", text: "Mit den Himmelsrichtungen. Wer weiß, wo Norden ist, kann eine Karte richtig halten, einem Weg folgen und anderen genau beschreiben, wo sie hinmüssen. Das klappt auch ohne Handyempfang." },
    fakten: ["Die rote oder dunkle Spitze der Kompassnadel zeigt nach Norden, weil die Erde selbst wie ein riesiger Magnet wirkt.", "Nachts hilft der Polarstern: Er steht fast genau im Norden.", "Mittags steht die Sonne bei uns im Süden. Dein Schatten zeigt dann nach Norden."],
    kann: [{ id: "h1", text: "Die acht Himmelsrichtungen kennen" }, { id: "h2", text: "Beschreiben, wo etwas liegt" }, { id: "h3", text: "Wegbeschreibungen folgen und eine Wegskizze zeichnen" }, { id: "h4", text: "Kompass und Kartenzeichen benutzen" }],
    pruefung: [{ k: "hr-rose#4", m: "bild-schreiben", p: 1 }, { k: "hr-lage", m: "lagekarte-wahl", p: 2, a: true }, { k: "hr-kontinent", m: "frage-wahl", p: 1 }, { k: "hr-skizze", m: "skizze", p: 6, a: true }, { k: "hr-lab", m: "labyrinth", p: 2 }, { k: "hr-spruch", m: "luecke", p: 2, a: true }],
    erklaerung: [
      { titel: "Die Windrose", bild: bildRose, text: ["Vier Haupthimmelsrichtungen: Norden, Osten, Süden, Westen. Im Uhrzeigersinn hilft «Nie Ohne Seife Waschen».", "Dazwischen liegen Nordosten, Südosten, Südwesten und Nordwesten. Nord oder Süd steht im Namen immer vorn."] },
      { titel: "Die Sonne hilft", text: ["Im Osten geht die Sonne auf, im Süden steigt sie hoch hinauf, im Westen wird sie untergehen, im Norden ist sie nie zu sehen.", "Mittags zeigt dein Schatten also nach Norden."] },
      { titel: "Der Kompass", text: ["Im Kompass dreht sich eine Magnetnadel. Eine Spitze zeigt immer nach Norden.", "So benutzt du ihn: 1. Halte ihn waagerecht und weg von Metall. 2. Warte, bis die Nadel ruhig ist. 3. Dreh das Gehäuse, bis das N unter der Nordspitze liegt. Jetzt kannst du jede Richtung ablesen."] },
      { titel: "Von wo aus?", bild: O.lageBild([{ id: "kirche", c: [2, 2] }, { id: "wald", c: [3, 1] }, { id: "see", c: [1, 3] }]), text: ["Der Wald liegt im Nordosten der Kirche. Der See liegt im Südwesten der Kirche.", "Achte immer darauf, von wo aus gefragt wird. Von der Kirche aus liegt der Wald im Nordosten. Vom Wald aus liegt die Kirche im Südwesten."] },
      { titel: "Eine Wegskizze zeichnen", text: ["1. Zeichne einen Pfeil mit N: Norden ist oben.", "2. Zeichne den Start und dann den Weg Schritt für Schritt, genau in der Himmelsrichtung aus dem Text.", "3. Zeichne auffällige Punkte ein, zum Beispiel Bach, Brücke oder Kirche, und beschrifte sie. Mehr braucht es nicht."] },
      { titel: "Check", check: { frage: "Du gehst nach Norden und biegst dann rechts ab. In welche Richtung gehst du jetzt?", antwort: "nach Osten", falsch: ["nach Westen", "nach Süden"], erklaerung: "Rechts von Norden liegt Osten: Nie Ohne Seife Waschen." } },
    ],
    karten: [
      { typ: "bild", id: "hr-rose", kann: "h1", titel: "Die Windrose", viewBox: "0 0 400 340", svg: viereck(400, 340) + rose(200, 170, 96), marken: O.RICHT.map(([n, dx, dy], i) => { const l = Math.hypot(dx, dy), a = i % 2 ? 112 : 128; return { nr: i + 1, x: Math.round(200 + (dx / l) * a), y: Math.round(170 + (dy / l) * a), begriff: n, auch: [O.KURZ[i], n.replace(/en$/, "")] }; }), merk: "Nie Ohne Seife Waschen. Bei den Nebenrichtungen steht Nord oder Süd vorn." },
      { typ: "richtung", id: "hr-pfeil", kann: "h1", titel: "Wohin zeigt der Pfeil?" },
      { typ: "luecke", id: "hr-spruch", kann: "h1", titel: "Ergänze den Merkvers.", text: "Im {Osten} geht die Sonne auf, im {Süden} steigt sie hoch hinauf, im {Westen} wird sie untergehen, im {Norden} ist sie nie zu sehen.", tipp: "Morgens siehst du die Sonne im Osten." },
      { typ: "lagekarte", id: "hr-lage", kann: "h2", titel: "Was liegt wo?" },
      { typ: "frage", id: "hr-kontinent", kann: "h2", frage: "In welcher Richtung liegt Europa von Afrika aus?", antwort: "im Norden", falsch: ["im Süden", "im Westen", "im Osten"], erklaerung: "Europa liegt nördlich von Afrika, dazwischen ist das Mittelmeer." },
      { typ: "frage", id: "hr-suedamerika", kann: "h2", frage: "In welcher Richtung liegt Südamerika von Europa aus?", antwort: "im Südwesten", falsch: ["im Nordwesten", "im Südosten", "im Osten"], erklaerung: "Von Europa aus musst du nach links und nach unten: Südwesten." },
      { typ: "frage", id: "hr-asien", kann: "h2", frage: "Welcher Kontinent liegt nordwestlich von Australien?", antwort: "Asien", falsch: ["Afrika", "Antarktis", "Südamerika"] },
      { typ: "labyrinth", id: "hr-lab", kann: "h3", titel: "Das Buchstaben-Labyrinth" },
      { typ: "skizze", id: "hr-skizze", kann: "h3", titel: "Auf Papier: Wegskizze" },
      { typ: "begriff", id: "hr-kompass", kann: "h4", begriff: "der Kompass", bedeutung: "Gerät mit einer Magnetnadel, die immer nach Norden zeigt." },
      { typ: "begriff", id: "hr-windrose", kann: "h1", begriff: "die Windrose", bedeutung: "Stern auf Karten und Kompassen, der die Himmelsrichtungen zeigt." },
      { typ: "begriff", id: "hr-legende", kann: "h4", begriff: "die Legende", bedeutung: "Kasten am Kartenrand, der erklärt, was die Zeichen und Farben auf der Karte bedeuten.", auch: ["Zeichenerklärung"] },
      { typ: "reihe", id: "hr-kompass-reihe", kann: "h4", titel: "So benutzt du einen Kompass. Bring die Schritte in die richtige Reihenfolge.", schritte: ["Kompass waagerecht halten, weg von Metall", "warten, bis die Nadel ruhig steht", "das N unter die Nordspitze drehen", "die gesuchte Richtung ablesen"] },
      { typ: "bild", id: "hr-zeichen", kann: "h4", titel: "Kartenzeichen", viewBox: "0 0 640 360", svg: zeichen(), marken: [{ nr: 1, x: 95, y: 78, begriff: "der Laubwald" }, { nr: 2, x: 520, y: 298, begriff: "der Nadelwald" }, { nr: 3, x: 84, y: 280, begriff: "die Kirche" }, { nr: 4, x: 288, y: 190, begriff: "die Brücke" }, { nr: 5, x: 420, y: 96, begriff: "die Bahnlinie", auch: ["Eisenbahn", "Eisenbahnlinie", "Schienen"] }, { nr: 6, x: 250, y: 322, begriff: "die Straße" }, { nr: 7, x: 374, y: 322, begriff: "der See" }, { nr: 8, x: 520, y: 128, begriff: "die Wiese" }], merk: "Laubbäume sind rund, Nadelbäume spitz." },
      { typ: "wahr", id: "hr-oben", kann: "h4", satz: "Auf den meisten Karten ist Norden oben.", wahr: true },
      { typ: "wahr", id: "hr-links", kann: "h1", satz: "Wenn du nach Norden schaust, liegt Osten links von dir.", wahr: false, korrektur: "Osten liegt dann rechts, Westen links und Süden hinter dir." },
      { typ: "erklaere", id: "hr-erkl-weg", kann: "h3", titel: "Schreibe eine Wegbeschreibung", frage: "Beschreibe jemandem den Weg von eurer Haustür bis zur nächsten Straßenecke und weiter zu einem Ziel deiner Wahl.", hilfe: "Benutze Himmelsrichtungen und auffällige Punkte. Tipp: Morgens steht die Sonne im Osten.", punkte: ["Start und Ziel sind genannt.", "Ich habe mindestens zwei Himmelsrichtungen benutzt.", "Ich habe auffällige Punkte genannt, zum Beispiel eine Kirche oder Brücke.", "Die Schritte stehen in der richtigen Reihenfolge."], muster: "Geh aus der Haustür und folge der Straße nach Süden bis zur Bäckerei. Bieg dort nach Westen ab und geh über die Brücke. Direkt hinter der Brücke liegt im Norden der Spielplatz." },
      { typ: "auftrag", id: "hr-a-schatz", art: "basteln", titel: "Schatzkarte für den Garten", text: "Zeichne eine Schatzkarte mit Nordpfeil, Legende und Wegbeschreibung: «Geh vom Baum fünf Schritte nach Osten …» Versteck ein Leckerli. Findet deine Familie den Schatz, oder ist {hund} schneller?" },
      { typ: "auftrag", id: "hr-a-gassi", art: "forschen", titel: "Gassi mit Kompass", text: "Nimm bei der nächsten Runde mit {hund3} einen Kompass oder das Handy mit. Sag an jeder Abzweigung, in welche Himmelsrichtung ihr geht. Zeichne zu Hause eine Wegskizze davon." },
    ],
  };
  const gradThema = {
    id: "gradnetz", name: "Das Gradnetz der Erde", icon: "🌐",
    warum: { frage: "Ein Schiff ist mitten im Atlantik in Not. Wie sagt der Kapitän genau, wo er ist?", text: "Mit zwei Zahlen aus dem Gradnetz, zum Beispiel 40° N / 40° W. Dort gibt es keine Straße und kein Haus, aber mit Breite und Länge findet die Rettung den Punkt sofort. Genau so arbeitet auch jedes Navi." },
    fakten: ["Der Nullmeridian läuft mitten durch die Sternwarte von Greenwich in London. Dort kann man mit einem Bein auf der Westhälfte und mit dem anderen auf der Osthälfte der Erde stehen.", "Vom einen Breitengrad zum nächsten sind es überall rund 111 Kilometer.", "Berlin liegt ungefähr bei 52° N / 13° O, Stuttgart bei 48° N / 9° O."],
    kann: [{ id: "g1", text: "Breitenkreise und Meridiane beschreiben" }, { id: "g2", text: "Äquator und Nullmeridian erklären" }, { id: "g3", text: "Punkte im Gradnetz bestimmen" }],
    pruefung: [{ k: "gr-punkt", m: "grad-bauen", p: 4, a: true }, { k: "gr-finden", m: "grad-finden", p: 2, a: true }, { k: "gr-luecke", m: "luecke", p: 3, a: true }, { k: "gr-bild#2", m: "bild-schreiben", p: 1 }, { k: "gr-gruppen#0", m: "gruppe-antippen", p: 2 }],
    erklaerung: [
      { titel: "Zwei Sorten Linien", bild: bildNetz, text: ["Breitenkreise laufen parallel zum Äquator. Sie sind unterschiedlich lang: Zu den Polen hin werden sie immer kürzer.", "Meridiane heißen auch Längenhalbkreise. Sie laufen vom Nordpol zum Südpol und sind alle gleich lang.", "Beide zusammen bilden das Gradnetz der Erde."] },
      { titel: "Wo fängt man an zu zählen?", text: ["Bei den Breitenkreisen beginnt man am Äquator. Er ist 0°. Nach Norden und Süden zählt man bis 90°, das sind die Pole.", "Bei den Meridianen beginnt man am Nullmeridian. Er läuft durch Greenwich bei London. Nach Westen und Osten zählt man bis 180°."] },
      { titel: "Einen Punkt bestimmen", bild: bildPunkt, text: ["1. Breite: Wie weit ist P vom Äquator entfernt, nach Norden oder Süden? Hier 40° nach Norden: 40° N.", "2. Länge: Wie weit ist P vom Nullmeridian entfernt, nach Westen oder Osten? Hier 40° nach Westen: 40° W.", "Aufschreiben: 40° N / 40° W. Zuerst immer die Breite."] },
      { titel: "Nie wieder vertauschen", text: ["Eselsbrücke: B kommt im Alphabet vor L. Also zuerst Breite, dann Länge.", "Zur Breite gehören N oder S und eine Zahl bis 90. Zur Länge gehören W oder O und eine Zahl bis 180.", "Leitersprossen sind breit und waagerecht: So liegen die Breitenkreise auf der Karte."] },
      { titel: "Check", check: { frage: "Wie schreibt man den Punkt: 20° nach Süden und 30° nach Osten?", antwort: "20° S / 30° O", falsch: ["30° O / 20° S", "20° N / 30° W"], erklaerung: "Zuerst die Breite mit N oder S, dann die Länge mit W oder O. B vor L." } },
    ],
    karten: [
      { typ: "bild", id: "gr-bild", kann: "g1", titel: "Das Gradnetz", viewBox: "0 0 640 330", svg: zweiGlobus(false), marken: [{ nr: 1, x: 60, y: 140, begriff: "der Meridian", auch: ["Längenhalbkreis", "Meridiane", "Längengrad"] }, { nr: 2, x: 157, y: 120, begriff: "der Nullmeridian" }, { nr: 3, x: 157, y: 20, begriff: "der Nordpol" }, { nr: 4, x: 157, y: 304, begriff: "der Südpol" }, { nr: 5, x: 540, y: 186, begriff: "der Äquator" }, { nr: 6, x: 440, y: 78, begriff: "der Breitenkreis", auch: ["Breitenkreise", "Breitengrad"] }], merk: "Links laufen die Linien von Pol zu Pol, rechts rundherum wie Ringe." },
      { typ: "grad", id: "gr-punkt", kann: "g3", titel: "Punkte im Gradnetz ablesen" },
      { typ: "begriff", id: "gr-breite", kann: "g1", begriff: "der Breitenkreis", bedeutung: "Linie, die parallel zum Äquator rund um die Erde läuft. Zu den Polen hin werden diese Linien kürzer.", auch: ["Breitengrad"] },
      { typ: "begriff", id: "gr-meridian", kann: "g1", begriff: "der Meridian", bedeutung: "Linie vom Nordpol zum Südpol. Alle diese Linien sind gleich lang.", auch: ["Längenhalbkreis", "Längengrad"] },
      { typ: "begriff", id: "gr-null", kann: "g2", begriff: "der Nullmeridian", bedeutung: "Der Längenhalbkreis mit 0 Grad. Er läuft durch die Sternwarte von Greenwich bei London." },
      { typ: "begriff", id: "gr-netz", kann: "g1", begriff: "das Gradnetz", bedeutung: "Das gedachte Netz aus Breitenkreisen und Meridianen, mit dem man jeden Ort der Erde angeben kann." },
      { typ: "grad", id: "gr-finden", kann: "g3", titel: "Welcher Punkt liegt dort?" },
      { typ: "gruppen", id: "gr-gruppen", kann: "g1", frageWahl: "Breitenkreis oder Meridian?", frageAntippen: "Tippe alles an, was passt zu:", gruppen: { "Breitenkreise": ["parallel zum Äquator", "unterschiedlich lang", "Zahlen von 0 bis 90", "Angabe mit N oder S"], "Meridiane": ["laufen von Pol zu Pol", "alle gleich lang", "Zahlen von 0 bis 180", "Angabe mit W oder O"] } },
      { typ: "luecke", id: "gr-luecke", kann: "g2", text: "Der längste Breitenkreis ist der {Äquator}. Der {Nullmeridian} läuft durch {Greenwich} bei London. Von dort zählt man nach {Westen} und Osten bis 180 Grad.", extra: ["Berlin", "Norden", "Nordpol"] },
      { typ: "zahl", id: "gr-90", kann: "g2", frage: "Auf welchem Breitengrad liegt der Nordpol?", antwort: 90, einheit: "Grad Nord", tipp: "Es ist die größte Zahl, die es bei den Breitengraden gibt." },
      { typ: "zahl", id: "gr-aeq-0", kann: "g2", frage: "Wie viel Grad Breite hat der Äquator?", antwort: 0, einheit: "Grad", tipp: "Dort fängt man an zu zählen." },
      { typ: "frage", id: "gr-zuerst", kann: "g3", frage: "Was steht bei 40° N / 70° W zuerst?", antwort: "die Breite", falsch: ["die Länge", "die Höhe"], merk: "B kommt im Alphabet vor L: erst Breite, dann Länge." },
      { typ: "frage", id: "gr-unmoeglich", kann: "g3", frage: "Welche Angabe kann es nicht geben?", antwort: "120° N / 20° O", falsch: ["80° N / 170° W", "10° S / 150° O", "0° / 90° W"], erklaerung: "Breitengrade gehen nur bis 90. 120° N gibt es also nicht." },
      { typ: "frage", id: "gr-berlin", kann: "g3", frage: "Welche Angabe passt ungefähr zu Berlin?", antwort: "52° N / 13° O", falsch: ["52° S / 13° O", "13° N / 52° O", "52° N / 13° W"], erklaerung: "Deutschland liegt nördlich vom Äquator und östlich vom Nullmeridian: also N und O." },
      { typ: "wahr", id: "gr-gleich", kann: "g1", satz: "Alle Breitenkreise sind gleich lang.", wahr: false, korrektur: "Der Äquator ist am längsten. Zu den Polen hin werden die Breitenkreise immer kürzer. Gleich lang sind die Meridiane." },
      { typ: "erklaere", id: "gr-erkl", kann: "g2", titel: "Erkläre: das Gradnetz", frage: "Beschreibe das Gradnetz der Erde. Erkläre dabei Breitenkreise und Meridiane.", punkte: ["Breitenkreise laufen parallel zum Äquator und sind unterschiedlich lang.", "Meridiane laufen von Pol zu Pol und sind gleich lang.", "Der Äquator ist 0° Breite, der Nullmeridian 0° Länge (Greenwich).", "Mit Breite und Länge kann man jeden Ort genau angeben."], muster: "Das Gradnetz besteht aus Breitenkreisen und Meridianen. Breitenkreise laufen parallel zum Äquator und werden zu den Polen hin kürzer. Meridiane laufen vom Nordpol zum Südpol und sind alle gleich lang. Man zählt vom Äquator nach Norden und Süden und vom Nullmeridian in Greenwich nach Westen und Osten. So kann man jeden Ort der Erde genau angeben." },
      { typ: "auftrag", id: "gr-a-orange", art: "basteln", titel: "Gradnetz auf der Orange", text: "Mal mit einem Stift Äquator, ein paar Breitenkreise und einige Meridiane auf eine Orange. Welche Linien sind gleich lang? Schäl sie danach: Die Schnitze laufen genau wie Meridiane von Pol zu Pol." },
      { typ: "auftrag", id: "gr-a-schiffe", art: "forschen", titel: "Schiffe versenken im Gradnetz", text: "Spielt Schiffe versenken auf einer Weltkarte im Atlas: Jeder versteckt drei Schiffe an Kreuzungen des Gradnetzes. Geraten wird nur mit richtigen Angaben, zum Beispiel «20° S / 40° W». Wer Breite und Länge vertauscht, setzt einmal aus." },
    ],
  };
  const massThema = {
    id: "massstab", name: "Der Maßstab", icon: "📏", bonus: true,
    warum: { frage: "Wie passt ganz Deutschland auf ein Blatt Papier?", text: "Man zeichnet alles kleiner. Der Maßstab verrät, wie viel kleiner. Wer ihn lesen kann, weiß schon vor dem Ausflug, wie weit der Weg wirklich ist." },
    fakten: ["Auf einer Wanderkarte ist 1 cm oft 250 Meter lang: Maßstab 1 : 25 000.", "Auf einem Spielzeugauto steht oft «1:64». Das echte Auto ist dann 64-mal so lang."],
    kann: [{ id: "m1", text: "Mit dem Maßstab rechnen" }],
    erklaerung: [
      { titel: "Was bedeutet 1 : 10?", text: ["Der Maßstab sagt, wie stark die Wirklichkeit verkleinert ist. 1 : 10 heißt: 1 cm auf dem Bild sind 10 cm in echt.", "Je größer die Zahl hinter dem Doppelpunkt, desto stärker ist verkleinert."] },
      { titel: "Nullen wegstreichen", text: ["1 : 200 000 heißt: 1 cm auf der Karte sind 200 000 cm in Wirklichkeit.", "Zwei Nullen weg, dann hast du Meter: 2000 m. Noch drei Nullen weg, dann hast du Kilometer: 2 km."] },
      { titel: "Check", check: { frage: "Maßstab 1 : 100 000. Wie lang ist 1 cm in Wirklichkeit?", antwort: "1 km", falsch: ["10 km", "100 m"], erklaerung: "100 000 cm sind 1000 m, also 1 km. Fünf Nullen weg." } },
    ],
    karten: [
      { typ: "massstab", id: "ms-rechnen", kann: "m1", titel: "Mit dem Maßstab rechnen" },
      { typ: "luecke", id: "ms-luecke", kann: "m1", text: "Der {Maßstab} sagt, wie stark die Wirklichkeit auf einer Karte {verkleinert} ist. Je {größer} die Zahl hinter dem Doppelpunkt, desto stärker ist verkleinert.", extra: ["kleiner", "vergrößert"] },
      { typ: "wahr", id: "ms-alle", kann: "m1", satz: "Alle Karten haben den gleichen Maßstab.", wahr: false, korrektur: "Ein Stadtplan zeigt wenig Gebiet sehr genau, eine Weltkarte viel Gebiet stark verkleinert. Deshalb haben sie verschiedene Maßstäbe." },
      { typ: "frage", id: "ms-genau", kann: "m1", frage: "Welche Karte zeigt am meisten Einzelheiten?", antwort: "1 : 10 000", falsch: ["1 : 100 000", "1 : 1 000 000", "1 : 50 000"], erklaerung: "Kleine Zahl, wenig verkleinert, viele Einzelheiten." },
      { typ: "begriff", id: "ms-begriff", kann: "m1", begriff: "der Maßstab", bedeutung: "Gibt an, wie viel kleiner etwas auf einer Karte gezeichnet ist als in Wirklichkeit." },
    ],
  };

  // ---------- Vorhandene Themen werden Stationen ----------
  const th = (id) => f.themen.find((x) => x.id === id);
  const zuordnen = (t, kann, plan) => { t.kann = kann; for (const k of t.karten) if (k.typ !== "auftrag" && !k.kann) k.kann = plan[k.id]; };
  const ko = th("kontinente"), oz = th("ozeane"), la = th("lage");
  ko.karten.push({ typ: "erklaere", id: "ko-erkl", kann: "c2", titel: "Erkläre: Arktis und Antarktis", frage: "Erkläre den Unterschied zwischen Arktis und Antarktis.", punkte: ["Die Arktis liegt am Nordpol, die Antarktis am Südpol.", "Die Arktis ist vor allem Meer mit Eis darauf.", "Die Antarktis ist ein Kontinent, also Land unter dem Eis."], muster: "Die Arktis liegt im Norden rund um den Nordpol. Dort ist unter dem Eis Meer. Die Antarktis liegt im Süden rund um den Südpol. Sie ist ein Kontinent, denn unter dem Eis ist Land." });
  zuordnen(ko, [{ id: "c1", text: "Die sieben Kontinente nennen und zeigen" }, { id: "c2", text: "Kontinente vergleichen und beschreiben" }], { "ko-karte": "c1", "ko-kontinent": "c2", "ko-groesse": "c2", "ko-groesster": "c2", "ko-kleinster": "c2", "ko-zahl": "c1", "ko-deutschland": "c1", "ko-arktis": "c2", "ko-russland": "c2", "ko-ural": "c2", "ko-tiere": "c2", "ko-bauwerke": "c2" });
  ko.pruefung = [{ k: "ko-karte#1", m: "welt-schreiben", p: 1, a: true }, { k: "ko-karte#4", m: "welt-schreiben", p: 1, a: true }, { k: "ko-karte#7", m: "welt-tippen", p: 1 }, { k: "ko-karte#5", m: "welt-schreiben", p: 1, a: true }, { k: "ko-groesse", m: "reihe", p: 3 }, { k: "ko-erkl", m: "erklaere", p: 3 }];
  oz.karten.push(
    { typ: "frage", id: "oz-nordamerika", kann: "o2", frage: "Nordamerika grenzt im Westen an welchen Ozean?", antwort: "Pazifik", falsch: ["Atlantik", "Indischer Ozean", "Südpolarmeer"], erklaerung: "Im Westen (links) liegt der Pazifik, im Osten (rechts) der Atlantik, im Norden das Nordpolarmeer." },
    { typ: "paare", id: "oz-grenzen", kann: "o2", titel: "Afrika hat drei Meere als Nachbarn. Was liegt wo?", paare: [["im Westen von Afrika", "Atlantik"], ["im Osten von Afrika", "Indischer Ozean"], ["im Norden von Afrika", "Mittelmeer"]] },
    { typ: "erklaere", id: "oz-erkl", kann: "o2", titel: "Beschreibe die Lage von Europa", frage: "Beschreibe, wo Europa liegt. Nenne die Nachbarn im Westen, Norden, Osten und Süden.", hilfe: "Fang so an: «Europa grenzt im Westen an …»", punkte: ["Im Westen liegt der Atlantik.", "Im Norden liegt das Nordpolarmeer.", "Im Osten liegt Asien (Grenze: Uralgebirge).", "Im Süden liegt das Mittelmeer, dahinter Afrika."], muster: "Europa grenzt im Westen an den Atlantik und im Norden an das Nordpolarmeer. Im Osten hängt Europa mit Asien zusammen, die Grenze ist das Uralgebirge. Im Süden liegt das Mittelmeer, auf der anderen Seite beginnt Afrika." });
  zuordnen(oz, [{ id: "o1", text: "Die drei Ozeane und die Polarmeere nennen und zeigen" }, { id: "o2", text: "Beschreiben, welches Meer wo liegt" }], { "oz-karte": "o1", "oz-ozean": "o1", "oz-groesse": "o1", "oz-groesster": "o1", "oz-atlantik": "o2", "oz-indisch": "o2", "oz-pazifik": "o2", "oz-mittelmeer": "o2", "oz-riese": "o1", "oz-eisbaer": "o2", "oz-zweimal": "o1" });
  oz.pruefung = [{ k: "oz-karte#11", m: "welt-schreiben", p: 1, a: true }, { k: "oz-karte#12", m: "welt-schreiben", p: 1, a: true }, { k: "oz-karte#13", m: "welt-schreiben", p: 1, a: true }, { k: "oz-grenzen#0", m: "paare", p: 2 }, { k: "oz-erkl", m: "erklaere", p: 4, a: true }];
  la.name = "Erde und Globus"; la.icon = "🌍";
  la.erklaerung[0] = { titel: "Der Globus", bild: bildGlobus, text: ["Der Globus ist ein kleines Modell der Erde. Er zeigt die Erde so, wie sie ist: als Kugel mit schräger Achse.", "Der Äquator teilt die Erde in Nordhalbkugel und Südhalbkugel. Ganz oben an der Erdachse liegt der Nordpol, ganz unten der Südpol."] };
  la.karten.unshift({ typ: "bild", id: "la-bild", kann: "e1", titel: "Der Globus", viewBox: "0 0 480 340", svg: globus(false), marken: [{ nr: 1, x: 270, y: 74, begriff: "der Nordpol" }, { nr: 2, x: 206, y: 256, begriff: "der Südpol" }, { nr: 3, x: 352, y: 214, begriff: "der Äquator" }, { nr: 4, x: 316, y: 26, begriff: "die Erdachse" }, { nr: 5, x: 214, y: 118, begriff: "die Nordhalbkugel" }, { nr: 6, x: 270, y: 228, begriff: "die Südhalbkugel" }], merk: "Die Erdachse steht schräg. Die Pole liegen genau an ihren Enden." });
  la.karten.push(
    { typ: "frage", id: "la-erdteil", kann: "e1", frage: "Was ist der Unterschied zwischen Globus und Weltkarte?", antwort: "Der Globus ist rund wie die Erde, die Karte ist flach und verzerrt", falsch: ["Der Globus zeigt nur Länder, die Karte nur Meere", "Die Karte ist genauer, der Globus ist nur Spielzeug", "Es gibt keinen Unterschied"], erklaerung: "Eine Kugel lässt sich nicht glatt auf Papier drücken. Darum wirken auf Weltkarten manche Gebiete viel zu groß, zum Beispiel Grönland." },
    { typ: "erklaere", id: "la-erkl", kann: "e2", titel: "Beschreibe den Aufbau des Globus", frage: "Beschreibe den Globus. Benutze die Wörter Erdachse, Pole, Äquator und Halbkugeln.", punkte: ["Der Globus ist ein Modell der Erde.", "Die Erdachse verbindet Nordpol und Südpol und steht schräg.", "Der Äquator läuft genau um die Mitte.", "Er teilt die Erde in Nordhalbkugel und Südhalbkugel."], muster: "Der Globus ist ein Modell der Erde. Die Erdachse verbindet den Nordpol mit dem Südpol und steht schräg. Genau um die Mitte läuft der Äquator. Er teilt die Erde in die Nordhalbkugel und die Südhalbkugel." });
  zuordnen(la, [{ id: "e1", text: "Den Globus beschriften: Pole, Achse, Äquator" }, { id: "e2", text: "Nord- und Südhalbkugel unterscheiden" }], { "la-aequator": "e1", "la-nordhalb": "e2", "la-suedhalb": "e2", "la-nordpol": "e1", "la-suedpol": "e1", "la-globus": "e1", "la-halbkugeln": "e2", "la-dtl": "e2", "la-suedpol-kontinent": "e1", "la-sueden": "e2", "la-afrika": "e2", "la-amerika": "e2", "la-osten": "e1", "la-teilen": "e2", "la-australien": "e2", "la-jahreszeit": "e2", "la-luecke": "e1" });
  la.pruefung = [{ k: "la-bild#4", m: "bild-schreiben", p: 1, a: true }, { k: "la-bild#3", m: "bild-schreiben", p: 1, a: true }, { k: "la-bild#5", m: "bild-schreiben", p: 1 }, { k: "la-halbkugeln#0", m: "gruppe-antippen", p: 2 }, { k: "la-erkl", m: "erklaere", p: 4 }];

  f.camp = true;
  f.arbeit = { titel: "Erdkunde-Arbeit: Unsere Erde", datum: "2027-01-12" };
  f.packliste = ["Füller und Ersatzpatrone", "spitzer Bleistift und Buntstifte für Skizzen", "Radiergummi", "Lineal"];
  f.tipps = ["Bei «Nenne» reichen Stichwörter. Bei «Beschreibe» und «Erkläre» brauchst du ganze Sätze.", "Im Gradnetz zuerst die Breite (N oder S), dann die Länge (W oder O). B vor L.", "Bei einer Skizze zuerst den Nordpfeil zeichnen.", "Fachwörter benutzen: Erdrotation statt «sie dreht sich».", "Zum Schluss alles noch einmal lesen: Hast du jede Teilaufgabe beantwortet?"];
  const bonus = f.themen.filter((x) => x.bonus);
  f.themen = [planetenThema, la, tagThema, ko, oz, richtungThema, gradThema].concat([massThema], bonus);
})(typeof window !== "undefined" ? window : globalThis);
