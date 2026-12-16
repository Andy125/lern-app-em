// Mathematik Klasse 5, Gymnasium Baden-Württemberg: Figuren. Vorbereitung auf die zweite Klassenarbeit.
// Sechs Themen: parallele und senkrechte Geraden, Koordinatensystem, Achsensymmetrie, Punktsymmetrie, besondere Vierecke, Kreise.
// Aufgaben selbst geschrieben. Zahlen und Figuren erzeugt die App jedes Mal neu (figuren.js und logic.js, Abschnitt Geometrie).
// «kann» sind die Fähigkeiten für die Ampel, «pruefung» ist der Bauplan für Prüfungs-Check und Probe-Klassenarbeit
// (k: Karte, m: Modus, p: Punkte, a: kommt auch in der Klassenarbeit vor).
// {hund} wird in der App durch den Namen des Hundes ersetzt. Keine Fürwörter für den Hund.
(function (root) {
  "use strict";
  const F = root.LN_FAECHER || (root.LN_FAECHER = []);
  const { zeichne, ecken, figEl, farben } = root.LN.FIG;
  const { LILA, GRUEN, ORANGE, TEXT, GRAU } = farben, BLAU = "#2a6fdb";
  const kasten = (X, Y, els) => zeichne({ X, Y, achsen: false }, els);
  const ks = (X, Y, els) => zeichne({ X, Y, achsen: true }, els);
  const gerade = (p, d, name, farbe, mehr) => Object.assign({ t: "gerade", p, d, name, farbe }, mehr || {});
  const punkt = (p, name, farbe, weg) => ({ t: "punkt", p, name, farbe, weg });
  const text = (p, t, farbe, gr) => ({ t: "text", p, text: t, farbe, gr });
  const strich = (a, b, farbe, name) => ({ t: "strecke", a, b, farbe: farbe || GRAU, strich: true, dick: 2, name });

  // ---------- Bilder für die Erklärungen ----------
  const bildLinien = kasten(12, 8, [
    { t: "strecke", a: [1, 7], b: [6, 7], farbe: LILA, dick: 4 }, punkt([1, 7], "A", TEXT, [0, -1]), punkt([6, 7], "B", TEXT, [0, -1]), text([9.4, 7], "Strecke", LILA, 17),
    { t: "strecke", a: [1, 4.2], b: [12.4, 4.2], farbe: GRUEN, dick: 4 }, punkt([1, 4.2], "C", TEXT, [0, -1]), punkt([6, 4.2], "D", TEXT, [0, -1]), text([9.4, 4.8], "Strahl", GRUEN, 17),
    gerade([0, 1.4], [1, 0], "", ORANGE, { dick: 4 }), punkt([3, 1.4], "E", TEXT, [0, -1]), punkt([6, 1.4], "F", TEXT, [0, -1]), text([9.4, 2], "Gerade", ORANGE, 17)]);
  const bildSenkrecht = kasten(12, 8, [gerade([6, 4], [2, 1], "g", LILA), gerade([6, 4], [-1, 2], "h", GRUEN), { t: "winkel", s: [6, 4], u: [2, 1], v: [-1, 2], farbe: ORANGE }, text([9.6, 2.6], "g ⊥ h", ORANGE, 22)]);
  const bildParallel = kasten(12, 8, [gerade([0, 1], [3, 1], "g", LILA), gerade([0, 4], [3, 1], "h", GRUEN), strich([3, 2], [2.1, 4.7], ORANGE), strich([9, 4], [8.1, 6.7], ORANGE), text([6, 6.9], "g ∥ h", ORANGE, 22), text([9.6, 2.2], "überall gleich weit", ORANGE, 14)]);
  const d41 = [4, 1], n41 = [-1, 4];
  const bildSenkZeichnen = kasten(12, 8, [{ t: "geodreieck", s: [5, 2.75], u: n41, g: 4, um: true }, gerade([1, 1.75], d41, "g", LILA), gerade([5, 2.75], n41, "h", GRUEN), punkt([4.25, 5.75], "P", ORANGE, [-1, 0.2]), { t: "winkel", s: [5, 2.75], u: d41, v: n41, farbe: ORANGE }]);
  const bildParZeichnen = kasten(12, 8, [{ t: "geodreieck", s: [6, 5.2], u: d41, g: 4.4, um: true }, gerade([6, 2.11], d41, "g", LILA), gerade([6, 5.2], d41, "h", GRUEN), punkt([3.6, 4.6], "P", ORANGE, [-0.2, 1])]);
  const bildWeit = kasten(12, 9, [gerade([2, 1.5], d41, "g", LILA), gerade([2, 1.5], n41, "", GRAU, { strich: true }), gerade([0.545, 7.321], d41, "h", GRUEN), { t: "winkel", s: [2, 1.5], u: d41, v: n41, farbe: ORANGE }, { t: "winkel", s: [0.545, 7.321], u: d41, v: n41, farbe: ORANGE }, text([2.6, 4.6], "6 cm", ORANGE, 17), text([4.4, 5.9], "Hilfsgerade", GRAU, 14)]);
  const bildKs = ks(8, 5, [punkt([0, 0], "Ursprung", ORANGE, [1, 0.6]), text([5.4, 0.6], "x-Achse: nach rechts", LILA, 15), text([2.6, 4.4], "y-Achse: nach oben", GRUEN, 15)]);
  const bildPunkt = ks(8, 5, [{ t: "strecke", a: [0, 0], b: [5, 0], farbe: LILA, dick: 5 }, { t: "strecke", a: [5, 0], b: [5, 3], farbe: GRUEN, dick: 5 }, punkt([5, 3], "P(5|3)", ORANGE, [1, 0.5]), text([2.5, 0.5], "5 nach rechts", LILA, 15), text([6.3, 1.5], "3 nach oben", GRUEN, 15)]);
  const bildAchsenpunkte = ks(8, 5, [punkt([4, 0], "A(4|0)", ORANGE, [0, 1]), punkt([0, 3], "B(0|3)", GRUEN, [2, 0.3]), punkt([0, 0], "", LILA)]);
  const bildTausch = ks(8, 6, [punkt([2, 5], "A(2|5)", GRUEN, [1, 0.4]), punkt([5, 2], "(5|2)", "#d9475c", [1, 0.4]), strich([2, 5], [5, 2], GRAU)]);
  const bildFalten = kasten(12, 8, [{ t: "poly", p: [[6, 1], [10, 4], [8, 7], [6, 5.5], [4, 7], [2, 4]], farbe: LILA }, gerade([6, 0], [0, 1], "", ORANGE, { strich: true }), text([8.6, 1], "Symmetrieachse", ORANGE, 15)]);
  const bildAchsen = kasten(13, 8, [{ t: "poly", p: [[1, 2], [6, 2], [6, 5], [1, 5]], farbe: LILA }, strich([3.5, 1], [3.5, 6], GRUEN), strich([0.3, 3.5], [6.7, 3.5], GRUEN), text([3.5, 7], "Rechteck: 2", TEXT, 15), { t: "poly", p: [[8, 2], [11, 2], [11, 5], [8, 5]], farbe: LILA }, strich([9.5, 1], [9.5, 6], GRUEN), strich([7.2, 3.5], [11.8, 3.5], GRUEN), strich([7.3, 1.3], [11.7, 5.7], GRUEN), strich([11.7, 1.3], [7.3, 5.7], GRUEN), text([9.5, 7], "Quadrat: 4", TEXT, 15)]);
  const bildSpiegelGeo = kasten(12, 8, [{ t: "geodreieck", s: [6, 4], u: [1, 0], g: 4 }, gerade([6, 0], [0, 1], "g", ORANGE), punkt([3, 4], "P", LILA, [0, -1]), punkt([9, 4], "P'", GRUEN, [0, -1]), text([4.6, 3.2], "3 cm", TEXT, 15), text([7.5, 3.2], "3 cm", TEXT, 15)]);
  const bildSchraeg = ks(9, 8, [gerade([0, 1], [1, 1], "g", ORANGE), strich([1, 5], [4, 2]), strich([2, 7], [6, 3]), strich([4, 6], [5, 5])].concat(figEl([[1, 5], [4, 6], [2, 7]], ["A", "B", "C"], LILA), figEl([[4, 2], [5, 5], [6, 3]], ["A'", "B'", "C'"], GRUEN)));
  const bildDrehung = kasten(12, 8, [{ t: "poly", p: [[2, 1], [8, 1], [10, 7], [4, 7]], farbe: LILA }, strich([2, 1], [10, 7]), strich([8, 1], [4, 7]), { t: "punkt", p: [6, 4], name: "Z", farbe: ORANGE, ring: true, weg: [1, 0] }]);
  const bildPunktSp = ks(11, 8, [strich([1, 2], [9, 6]), strich([4, 1], [6, 7]), strich([3, 4], [7, 4]), { t: "punkt", p: [5, 4], name: "Z", farbe: ORANGE, ring: true, weg: [0.3, 1] }].concat(figEl([[1, 2], [4, 1], [3, 4]], ["A", "B", "C"], LILA), figEl([[9, 6], [6, 7], [7, 4]], ["A'", "B'", "C'"], GRUEN)));
  const bildPunktGeo = kasten(12, 8, [{ t: "geodreieck", s: [6, 4], u: [2, 1], g: 4.4 }, strich([2, 2], [10, 6]), punkt([2, 2], "A", LILA, [-0.4, -1]), punkt([10, 6], "A'", GRUEN, [0.4, -1]), { t: "punkt", p: [6, 4], name: "Z", farbe: ORANGE, ring: true, weg: [0.4, -1] }]);
  const bildVergleich = kasten(13, 8, figEl([[1, 2], [4, 2], [4, 5]], ["A", "B", "C"], LILA).concat([{ t: "punkt", p: [6.5, 4], name: "Z", farbe: ORANGE, ring: true, weg: [0, -1] }], figEl([[12, 6], [9, 6], [9, 3]], ["A'", "B'", "C'"], GRUEN), [text([6.5, 7.3], "halbe Drehung um Z", TEXT, 15)]));
  // Das Haus der Vierecke
  const zimmer = (x, y, b, h, name, form) => `<rect x="${x}" y="${y}" width="${b}" height="${h}" fill="#fff" stroke="#d9475c" stroke-width="3"/><path d="${form}" transform="translate(${x + 20} ${y + h / 2 - 18})" fill="#4b3fb0" fill-opacity=".18" stroke="#4b3fb0" stroke-width="3" stroke-linejoin="round"/><text x="${x + b / 2 + 34}" y="${y + h / 2 + 7}" text-anchor="middle" font-size="19" font-weight="700" fill="#2b2550" font-family="Sora, system-ui, sans-serif">${name}</text>`;
  const bildHaus = `<svg viewBox="0 0 640 400" role="img" aria-hidden="true"><rect width="640" height="400" fill="#fffdf8"/><path d="M40 130 L150 20 L490 20 L600 130 Z" fill="#ffe9ec" stroke="#d9475c" stroke-width="3"/><rect x="520" y="14" width="34" height="62" fill="#fff" stroke="#d9475c" stroke-width="3"/>`
    + `<path d="M0 0 H38 V38 H0 Z" transform="translate(200 58)" fill="#4b3fb0" fill-opacity=".18" stroke="#4b3fb0" stroke-width="3"/><text x="330" y="84" text-anchor="middle" font-size="22" font-weight="800" fill="#2b2550" font-family="Sora, system-ui, sans-serif">Quadrat</text>`
    + zimmer(40, 130, 280, 80, "Rechteck", "M0 2 H58 V34 H0 Z") + zimmer(320, 130, 280, 80, "Raute", "M0 18 L29 0 L58 18 L29 36 Z") + zimmer(40, 210, 280, 80, "Parallelogramm", "M14 2 H62 L48 34 H0 Z") + zimmer(320, 210, 280, 80, "Drachenviereck", "M0 18 L18 0 L58 18 L18 36 Z") + zimmer(40, 290, 280, 80, "Trapez", "M12 2 H42 L60 34 H0 Z")
    + `<path d="M344 196 L300 226 m2 -13 l-3 14 l14 -1" fill="none" stroke="#0f9c7e" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const pg = [[1, 1], [6, 1], [8, 4.5], [3, 4.5]];
  const bildPgZeichnen = kasten(11, 7, [gerade([1, 1], [1, 0], "", GRAU, { strich: true, dick: 2 }), gerade([3, 4.5], [1, 0], "", GRUEN, { strich: true, dick: 2.4 }), gerade([1, 1], [2, 3.5], "", GRUEN, { strich: true, dick: 2.4 }), { t: "poly", p: pg, farbe: LILA }].concat(ecken(pg, ["A", "B", "C", "D"], LILA), [text([3.5, 0.5], "a = 5 cm", ORANGE, 15), text([8.4, 2.4], "b = 4 cm", ORANGE, 15), text([7, 5.4], "Parallele zu AB", GRUEN, 14)]));
  const bildTrennung = kasten(13, 7, [{ t: "poly", p: [[1, 1], [6, 1], [5, 5], [2, 5]], farbe: LILA }, text([3.5, 6], "Trapez", TEXT, 15), text([3.5, 0.5], "parallel", ORANGE, 13), { t: "poly", p: [[10, 0.7], [12, 3.6], [10, 5.2], [8, 3.6]], farbe: LILA }, text([10, 6], "Drachenviereck", TEXT, 15), text([7.9, 4.8], "gleich", GRUEN, 13), text([12.1, 4.8], "gleich", GRUEN, 13)]);
  const bildKreis = kasten(12, 8, [{ t: "kreis", m: [6, 4], r: 3.5, farbe: LILA }, { t: "strecke", a: [2.5, 4], b: [9.5, 4], farbe: GRUEN, dick: 4 }, { t: "strecke", a: [6, 4], b: [8.1, 6.8], farbe: ORANGE, dick: 4 }, punkt([6, 4], "M", TEXT, [-0.3, 1]), text([4.2, 3.4], "Durchmesser d", GRUEN, 15), text([8.3, 5.1], "Radius r", ORANGE, 15)]);
  const bildLage = ks(9, 7, [{ t: "kreis", m: [4, 3.5], r: 3, farbe: LILA }, punkt([4, 3.5], "M", LILA), punkt([7, 3.5], "A", GRUEN, [1, 0.3]), punkt([5, 5], "B", ORANGE, [1, 0.3]), punkt([8, 6], "C", BLAU, [1, 0.3])]);
  const bildZwei = kasten(12, 7, [{ t: "kreis", m: [4, 3.5], r: 3, farbe: LILA }, { t: "kreis", m: [8, 3.5], r: 2, farbe: GRUEN }, punkt([4, 3.5], "P", LILA), punkt([8, 3.5], "Q", GRUEN), punkt([6.625, 4.95], "", ORANGE), punkt([6.625, 2.05], "", ORANGE), text([6.6, 6.4], "2 Schnittpunkte", ORANGE, 15)]);

  F.push({
    id: "figuren",
    name: "Mathematik",
    kurz: "Mathe",
    icon: "📐",
    camp: true,
    arbeit: { titel: "Mathe-Arbeit: Figuren", datum: "2026-12-18" },
    packliste: ["spitzer Bleistift und Spitzer", "Geodreieck", "Zirkel (Mine fest und spitz)", "Radiergummi", "Füller"],
    tipps: ["Mehr als 1 mm daneben zählt beim Zeichnen als Fehler. Also vorher spitzen und langsam anlegen.", "Erst alle Aufgaben lesen, dann mit der anfangen, die du sicher kannst.", "Vor jedem Koordinatensystem die größten Zahlen suchen, damit alles passt.", "Alles beschriften: Punkte, Geraden, Spiegelpunkte mit Strich (A')."],
    themen: [
      {
        id: "geraden", name: "Parallel und senkrecht", icon: "🛤️", buch: "Seite 46 bis 49",
        warum: { frage: "Warum fällt ein Zug nicht von den Schienen?", text: "Weil die Schienen überall den gleichen Abstand haben. Sie sind parallel. Und die Schwellen liegen senkrecht dazu. Wer Häuser, Möbel oder Pläne zeichnet, braucht beides ständig." },
        fakten: ["Durch zwei Punkte geht genau eine Gerade.", "Die Schienen der meisten Bahnstrecken in Deutschland sind 1435 Millimeter voneinander entfernt.", "«Orthogonal» ist nur ein anderes Wort für senkrecht. Es kommt aus dem Griechischen."],
        kann: [
          { id: "k11", text: "Strecke, Strahl und Gerade unterscheiden" },
          { id: "k12", text: "Senkrechte und parallele Geraden zeichnen" },
          { id: "k13", text: "Prüfen, ob Geraden senkrecht oder parallel sind" },
          { id: "k14", text: "Parallelen mit mehr als 4 cm Abstand zeichnen" },
        ],
        pruefung: [{ k: "f-linie", m: "linie-zaehlen", p: 2, a: true }, { k: "f-lage", m: "lage-wahl", p: 2 }, { k: "f-lot-profi", m: "gerade-setzen", p: 2, a: true }, { k: "f-papier-schnitt", m: "papier", p: 3 }, { k: "f-papier-weit", m: "papier", p: 3, a: true }],
        erklaerung: [
          { titel: "Strecke, Strahl, Gerade", bild: bildLinien, text: ["Schau auf die Enden. Eine Strecke hört auf beiden Seiten auf, deshalb kannst du sie messen.", "Ein Strahl hat nur einen Anfang. Eine Gerade hat weder Anfang noch Ende."] },
          { titel: "Senkrecht zueinander", bild: bildSenkrecht, text: ["g und h bilden einen rechten Winkel. Man schreibt g ⊥ h. Ein anderes Wort dafür ist orthogonal.", "Achtung: Senkrecht heißt nicht «von oben nach unten». Die Geraden dürfen auch schräg im Heft liegen."] },
          { titel: "Parallel zueinander", bild: bildParallel, text: ["g und h haben überall den gleichen Abstand und keinen Schnittpunkt. Man schreibt g ∥ h.", "Den Abstand misst man immer im rechten Winkel."] },
          { titel: "Eine Senkrechte zeichnen", bild: bildSenkZeichnen, text: ["1. Leg die Mittellinie des Geodreiecks genau auf g.", "2. Schieb das Geodreieck an g entlang, bis die lange Kante durch P geht.", "3. Zeichne h an der langen Kante."] },
          { titel: "Eine Parallele zeichnen", bild: bildParZeichnen, text: ["1. Auf dem Geodreieck sind dünne Hilfslinien, die parallel zur langen Kante laufen. Leg eine davon auf g.", "2. Schieb, bis die lange Kante durch P geht. Dabei bleibt g parallel zu den Hilfslinien.", "3. Zeichne h an der langen Kante."] },
          { titel: "Der Trick für mehr als 4 cm", bild: bildWeit, text: ["Die Hilfslinien reichen nur bis 4 cm. Für 6 cm brauchst du eine Hilfsgerade.", "1. Zeichne eine Hilfsgerade senkrecht zu g. 2. Miss auf ihr 6 cm ab und mach einen Punkt. 3. Zeichne dort h, senkrecht zur Hilfsgeraden. Fertig: g ∥ h."] },
          { titel: "Check", check: { frage: "Du brauchst eine Parallele zu g mit 7 cm Abstand. Was zeichnest du zuerst?", antwort: "eine Hilfsgerade senkrecht zu g", falsch: ["die Parallele h nach Augenmaß", "einen Kreis um g"], erklaerung: "Auf der Hilfsgeraden misst du 7 cm ab. Dort zeichnest du h, wieder senkrecht zur Hilfsgeraden." } },
        ],
        karten: [
          { typ: "linie", id: "f-linie", kann: "k11", titel: "Strecke, Strahl oder Gerade?", zaehlen: true },
          { typ: "lot", id: "f-senkrecht", kann: "k12", titel: "Senkrechte zeichnen", lage: "senkrecht" },
          { typ: "lage", id: "f-lage", kann: "k13", titel: "Senkrecht, parallel oder weder noch?", richtungen: "schraeg" },
          { typ: "lot", id: "f-parallel", kann: "k12", titel: "Parallele zeichnen", lage: "parallel" },
          { typ: "reihe", id: "f-weit-reihe", kann: "k14", titel: "Parallele mit 6 cm Abstand: Bring die Schritte in die richtige Reihenfolge.", schritte: ["Hilfsgerade senkrecht zu g zeichnen", "auf der Hilfsgeraden 6 cm abmessen", "h senkrecht zur Hilfsgeraden zeichnen", "an zwei Stellen nachmessen"] },
          { typ: "papier", id: "f-papier-weit", kann: "k14", titel: "Auf Papier: Parallele mit viel Abstand", form: "weit" },
          { typ: "begriff", id: "f-strecke", kann: "k11", begriff: "die Strecke", bedeutung: "Gerade Linie mit zwei Endpunkten. Man kann sie messen." },
          { typ: "begriff", id: "f-strahl", kann: "k11", begriff: "der Strahl", bedeutung: "Gerade Linie mit einem Anfangspunkt, aber ohne Ende.", auch: ["Halbgerade", "die Halbgerade"], merk: "Wie das Licht einer Taschenlampe." },
          { typ: "begriff", id: "f-gerade", kann: "k11", begriff: "die Gerade", bedeutung: "Gerade Linie ohne Anfang und ohne Ende." },
          { typ: "begriff", id: "f-orthogonal", kann: "k13", begriff: "orthogonal", bedeutung: "Anderes Wort für senkrecht: Die Geraden bilden einen rechten Winkel.", auch: ["senkrecht"] },
          { typ: "begriff", id: "f-abstand", kann: "k13", begriff: "der Abstand", bedeutung: "Länge des kürzesten Wegs. Man misst ihn immer im rechten Winkel." },
          { typ: "welche", id: "f-welche", kann: "k13", titel: "Finde die passende Gerade", frage: "gemischt" },
          { typ: "lot", id: "f-lot-profi", kann: "k12", titel: "Profi: schräg liegende Geraden", lage: "gemischt", schraeg: true },
          { typ: "frage", id: "f-zeichen", kann: "k13", frage: "Was bedeutet g ∥ k?", antwort: "g und k sind parallel", falsch: ["g und k sind senkrecht zueinander", "g und k sind gleich lang", "g und k schneiden sich"], erklaerung: "Das Zeichen ∥ besteht selbst aus zwei parallelen Strichen." },
          { typ: "abstand", id: "f-abstand-parallel", kann: "k13", titel: "Abstand von Parallelen", art: "parallel" },
          { typ: "papier", id: "f-papier-schnitt", kann: "k12", titel: "Auf Papier: Senkrechte und Parallele durch P", form: "schnitt" },
          { typ: "folge", id: "f-folge", kann: "k13", titel: "Knobeln mit ⊥ und ∥" },
          { typ: "wahr", id: "f-kein-schnitt", kann: "k13", satz: "Zwei Geraden, die sich auf dem Blatt nicht schneiden, sind immer parallel.", wahr: false, korrektur: "Vielleicht schneiden sie sich erst außerhalb des Blatts. Parallel sind sie nur, wenn der Abstand überall gleich ist." },
          { typ: "papier", id: "f-papier-linien", kann: "k11", titel: "Auf Papier: Strecke, Strahl, Gerade", form: "linien" },
          { typ: "auftrag", id: "f-a-faltwinkel", art: "basteln", titel: "Faltwinkel", text: "Falte ein Blatt Papier einmal irgendwie. Falte es noch einmal so, dass die Faltkante genau auf sich selbst liegt. Die Ecke ist ein rechter Winkel. Prüf damit fünf Ecken in deinem Zimmer." },
          { typ: "auftrag", id: "f-a-gassi", art: "bewegen", titel: "Parallel-Gassi", text: "Geh mit {hund3} und einem Erwachsenen eine Weile genau parallel zum Gehwegrand, immer mit gleichem Abstand. Wie lange schafft {hund} das?" },
        ],
      },
      {
        id: "koordinaten", name: "Koordinatensystem", icon: "🗺️", buch: "Seite 50 bis 52",
        warum: { frage: "{hund} hat einen Knochen im Garten vergraben. Wie sagst du genau, wo er liegt?", text: "Mit zwei Zahlen: so viele Schritte nach rechts, so viele nach oben. Genau so funktioniert ein Koordinatensystem. Auch Navis, Spiele und Landkarten arbeiten damit." },
        fakten: ["Das O am Nullpunkt kommt vom lateinischen Wort «origo». Das heißt Ursprung.", "Das übliche Koordinatensystem heißt auch «kartesisch», nach dem französischen Gelehrten René Descartes.", "Beim Schach hat jedes Feld einen Buchstaben und eine Zahl. Das ist auch eine Art Koordinatensystem."],
        kann: [
          { id: "k21", text: "Ein passendes Koordinatensystem zeichnen" },
          { id: "k22", text: "Punkte eintragen und ablesen" },
        ],
        pruefung: [{ k: "f-achsenlaenge", m: "achsenlaenge", p: 1 }, { k: "f-punkt", m: "punkt-lesen", p: 2, a: true }, { k: "f-vier-punkte", m: "punkte-setzen", p: 4, a: true }, { k: "f-auf-y", m: "frage-wahl", p: 1 }, { k: "f-papier-diagonalen", m: "papier", p: 3, a: true }],
        erklaerung: [
          { titel: "Zwei Achsen", bild: bildKs, text: ["Die x-Achse läuft nach rechts, die y-Achse nach oben. Sie stehen senkrecht aufeinander und treffen sich im Ursprung, dem Punkt (0|0).", "Der Abstand zwischen den Zahlen ist immer gleich, meistens 1 cm, also 2 Kästchen."] },
          { titel: "Einen Punkt finden", bild: bildPunkt, text: ["P(5|3) heißt: vom Ursprung 5 nach rechts, dann 3 nach oben. Die erste Zahl ist die x-Koordinate, die zweite die y-Koordinate.", "Eselsbrücke: Erst gehst du ins Haus hinein (nach rechts), dann die Treppe hoch (nach oben)."] },
          { titel: "Die häufigste Falle", bild: bildTausch, text: ["(2|5) und (5|2) sind zwei verschiedene Punkte. Wer x und y vertauscht, landet ganz woanders.", "Prüf jeden Punkt einmal nach: Erste Zahl nach rechts, zweite nach oben."] },
          { titel: "Punkte auf den Achsen", bild: bildAchsenpunkte, text: ["Ist y = 0, gehst du gar nicht nach oben: Der Punkt liegt auf der x-Achse.", "Ist x = 0, gehst du gar nicht nach rechts: Der Punkt liegt auf der y-Achse."] },
          { titel: "Das passende Koordinatensystem", text: ["Bevor du zeichnest: Such unter allen Punkten die größte x-Zahl und die größte y-Zahl. So lang müssen die Achsen mindestens sein.", "Beispiel: A(1|2), B(8|3), C(4|6). Die x-Achse geht mindestens bis 8, die y-Achse mindestens bis 6. Nimm eins mehr, dann ist Platz.", "Nicht vergessen: Pfeilspitzen, x und y an die Achsen, Zahlen gleichmäßig."] },
          { titel: "Check", check: { frage: "Wo liegt der Punkt (0|4)?", antwort: "auf der y-Achse", falsch: ["auf der x-Achse", "im Ursprung"], erklaerung: "x ist 0, also gehst du nicht nach rechts. Du gehst nur 4 nach oben und bleibst auf der y-Achse." } },
        ],
        karten: [
          { typ: "punkt", id: "f-punkt", kann: "k22", titel: "Punkte ablesen und eintragen" },
          { typ: "punkte", id: "f-vier-punkte", kann: "k22", titel: "Vier Punkte, eine Figur" },
          { typ: "achsenlaenge", id: "f-achsenlaenge", kann: "k21", titel: "Wie groß muss es sein?" },
          { typ: "frage", id: "f-auf-y", kann: "k22", frage: "Welcher Punkt liegt auf der y-Achse?", antwort: "(0|6)", falsch: ["(6|0)", "(6|6)", "(1|6)"], erklaerung: "Auf der y-Achse ist die x-Koordinate immer 0." },
          { typ: "frage", id: "f-ks-fehler", kann: "k21", frage: "Ben hat die Achsen so beschriftet: 1, 2, 4, 5, 6. Was ist falsch?", antwort: "Er hat die 3 vergessen, die Abstände stimmen nicht mehr", falsch: ["Er darf keine geraden Zahlen nehmen", "Die Achsen müssen bei 1 anfangen", "Nichts, das ist richtig"], erklaerung: "Die Einteilung muss gleichmäßig sein und darf keine Zahl auslassen. Sonst landen alle Punkte falsch." },
          { typ: "papier", id: "f-papier-diagonalen", kann: "k21", titel: "Auf Papier: Wo schneiden sich die Diagonalen?", form: "diagonalen" },
          { typ: "begriff", id: "f-ursprung", kann: "k21", begriff: "der Ursprung", bedeutung: "Der Punkt (0|0), an dem sich die beiden Achsen treffen.", auch: ["Koordinatenursprung", "der Koordinatenursprung"] },
          { typ: "begriff", id: "f-xachse", kann: "k21", begriff: "die x-Achse", bedeutung: "Die waagerechte Achse. Sie läuft nach rechts." },
          { typ: "begriff", id: "f-yachse", kann: "k21", begriff: "die y-Achse", bedeutung: "Die Achse, die nach oben läuft." },
          { typ: "luecke", id: "f-ks-luecke", kann: "k22", titel: "Setze die Wörter ein.", text: "Bei P(7|2) ist 7 die {x-Koordinate} und 2 die {y-Koordinate}. Du gehst 7 nach {rechts} und 2 nach {oben}.", extra: ["links", "unten"] },
          { typ: "wahr", id: "f-y-null", kann: "k22", satz: "Alle Punkte mit der y-Koordinate 0 liegen auf der x-Achse.", wahr: true, erklaerung: "Stimmt. Wer nicht nach oben geht, bleibt auf der x-Achse." },
          { typ: "wahr", id: "f-gleiche-zahlen", kann: "k22", satz: "Die Punkte (3|4) und (4|3) sind derselbe Punkt.", wahr: false, korrektur: "Die Reihenfolge zählt: (3|4) ist 3 nach rechts und 4 nach oben, (4|3) ist 4 nach rechts und 3 nach oben." },
          { typ: "papier", id: "f-papier-figur", kann: "k21", titel: "Auf Papier: Welche Figur entsteht?", form: "figur" },
          { typ: "auftrag", id: "f-a-schatzkarte", art: "basteln", titel: "Garten-Schatzkarte", text: "Zeichne ein Koordinatensystem von deinem Zimmer oder Garten. Versteck ein Leckerli und schreib nur die Koordinaten auf. Wer findet den Platz zuerst, deine Familie oder {hund}?" },
        ],
      },
      {
        id: "achsen", name: "Achsensymmetrie", icon: "🦋", buch: "Seite 53 bis 56",
        warum: { frage: "Warum sieht ein Schmetterling so ordentlich aus?", text: "Weil seine linke und rechte Hälfte zueinander passen wie Bild und Spiegelbild. Faltest du ihn in der Mitte, liegen beide Flügel aufeinander. Das steckt auch in Logos, Gesichtern und Gebäuden." },
        fakten: ["Eine Schneeflocke mit sechs gleichen Armen hat 6 Symmetrieachsen.", "Ein Kreis hat unendlich viele Symmetrieachsen. Jede Gerade durch den Mittelpunkt ist eine.", "Gesichter sind nie ganz genau achsensymmetrisch. Schau mal in den Spiegel."],
        kann: [
          { id: "k31", text: "Symmetrieachsen finden und einzeichnen" },
          { id: "k32", text: "Figuren an einer Geraden spiegeln" },
        ],
        pruefung: [{ k: "f-achsen", m: "achsen-zaehlen", p: 2 }, { k: "f-achsen", m: "achse-setzen", p: 2, a: true }, { k: "f-spiegel-gerade", m: "spiegel-figur", p: 3, a: true }, { k: "f-spiegel-schraeg", m: "spiegel-figur", p: 3 }, { k: "f-papier-achse", m: "papier", p: 3, a: true }],
        erklaerung: [
          { titel: "Der Falt-Test", bild: bildFalten, text: ["Eine Figur ist achsensymmetrisch, wenn du sie so falten kannst, dass beide Hälften genau aufeinanderliegen.", "Die Faltlinie heißt Symmetrieachse."] },
          { titel: "Alle Achsen finden", bild: bildAchsen, text: ["Ein Rechteck hat 2 Achsen, ein Quadrat 4. Probier immer: senkrecht, waagerecht und schräg.", "Die Falle: Beim Rechteck sind die Diagonalen keine Symmetrieachsen. Falte ein Blatt Papier an der Diagonale, dann siehst du es."] },
          { titel: "Spiegeln mit dem Geodreieck", bild: bildSpiegelGeo, text: ["1. Leg die Mittellinie auf die Achse g und die lange Kante an den Punkt P.", "2. Lies den Abstand ab, hier 3 cm.", "3. Mach auf der anderen Seite bei 3 cm einen Punkt. Das ist P'.", "Das machst du mit jeder Ecke. Dann verbindest du die neuen Punkte."] },
          { titel: "Schräge Achse", bild: bildSchraeg, text: ["Auch hier steht die Verbindung von Punkt und Spiegelpunkt senkrecht auf g.", "Läuft g genau durch die Kästchen-Ecken, gehst du quer über die Kästchen: so viele bis g, genauso viele dahinter."] },
          { titel: "Zwei Regeln zum Merken", text: ["1. Die Verbindung von P und P' steht senkrecht auf der Achse.", "2. P und P' sind gleich weit von der Achse entfernt.", "Ein Punkt, der genau auf der Achse liegt, bleibt beim Spiegeln, wo er ist."] },
          { titel: "Check", check: { frage: "P ist 4 cm von der Achse entfernt. Wie weit ist P' von P entfernt?", antwort: "8 cm", falsch: ["4 cm", "2 cm"], erklaerung: "4 cm bis zur Achse und noch einmal 4 cm dahinter: zusammen 8 cm." } },
        ],
        karten: [
          { typ: "achsen", id: "f-achsen", kann: "k31", titel: "Symmetrieachsen finden" },
          { typ: "spiegeln", id: "f-spiegel-gerade", kann: "k32", titel: "An einer Geraden spiegeln", art: "achse", richtung: "achsen", beruehrt: true },
          { typ: "wahr", id: "f-rechteck-diagonale", kann: "k31", satz: "Die Diagonalen eines Rechtecks sind immer Symmetrieachsen.", wahr: false, korrektur: "Das gilt nur beim Quadrat. Bei anderen Rechtecken passen die Hälften beim Falten an der Diagonale nicht aufeinander." },
          { typ: "spiegelfehler", id: "f-spiegel-fehler", kann: "k32", titel: "Detektiv: Wurde richtig gespiegelt?", art: "achse", richtung: "alle" },
          { typ: "spiegeln", id: "f-spiegel-schraeg", kann: "k32", titel: "An einer schrägen Geraden spiegeln", art: "achse", richtung: "diagonal" },
          { typ: "papier", id: "f-papier-achse", kann: "k32", titel: "Auf Papier: Dreieck an g spiegeln", form: "achse", richtung: "diagonal" },
          { typ: "gruppen", id: "f-buchstaben-achse", kann: "k31", frageWahl: "Ist der Druckbuchstabe achsensymmetrisch?", frageAntippen: "Tippe alle Druckbuchstaben an:", gruppen: { "achsensymmetrisch": ["A", "M", "T", "U", "H", "X"], "nicht achsensymmetrisch": ["F", "G", "L", "P", "R", "N"] }, tipp: "Falte den Buchstaben in Gedanken, einmal in der Mitte von oben nach unten, einmal quer." },
          { typ: "begriff", id: "f-symmetrieachse", kann: "k31", begriff: "die Symmetrieachse", bedeutung: "Die Faltlinie einer Figur. An ihr passen beide Hälften genau aufeinander.", auch: ["Spiegelachse", "die Spiegelachse"] },
          { typ: "luecke", id: "f-achse-luecke", kann: "k32", titel: "Setze die Wörter ein.", text: "Punkt und Spiegelpunkt haben den {gleichen} Abstand zur Symmetrieachse. Ihre Verbindung steht {senkrecht} auf der Achse.", extra: ["doppelten", "parallel"] },
          { typ: "frage", id: "f-kreis-achsen", kann: "k31", frage: "Wie viele Symmetrieachsen hat ein Kreis?", antwort: "unendlich viele", falsch: ["4", "8", "keine"], erklaerung: "Jede Gerade durch den Mittelpunkt ist eine Symmetrieachse." },
          { typ: "papier", id: "f-papier-achse2", kann: "k32", titel: "Auf Papier: noch ein Dreieck spiegeln", form: "achse", richtung: "achsen" },
          { typ: "auftrag", id: "f-a-faltstern", art: "basteln", titel: "Weihnachtsstern falten", text: "Falte ein Blatt zweimal, schneide Muster hinein und klapp es auf. Wie viele Symmetrieachsen hat dein Stern? Häng ihn ans Fenster." },
        ],
      },
      {
        id: "punktsym", name: "Punktsymmetrie", icon: "🃏", buch: "Seite 57 bis 60",
        warum: { frage: "Warum kannst du eine Spielkarte nie falsch herum halten?", text: "Weil sie punktsymmetrisch ist. Drehst du sie auf den Kopf, sieht sie genauso aus. Windräder und manche Logos funktionieren genauso." },
        fakten: ["Viele Spielkarten sind punktsymmetrisch, damit man sie nicht umdrehen muss.", "Ein Parallelogramm ist punktsymmetrisch, obwohl es meistens keine einzige Symmetrieachse hat.", "Das Wort NOON (englisch für Mittag) sieht nach einer halben Drehung in Druckbuchstaben genauso aus."],
        kann: [
          { id: "k41", text: "Symmetriezentrum finden, Symmetrien erkennen" },
          { id: "k42", text: "Figuren an einem Punkt spiegeln" },
        ],
        pruefung: [{ k: "f-zentrum", m: "zentrum-lesen", p: 2, a: true }, { k: "f-symart", m: "symart-wahl", p: 2 }, { k: "f-spiegel-punkt", m: "spiegel-figur", p: 3, a: true }, { k: "f-punkt-fehler", m: "spiegel-fehler", p: 2 }, { k: "f-papier-punkt", m: "papier", p: 3, a: true }],
        erklaerung: [
          { titel: "Der Dreh-Test", bild: bildDrehung, text: ["Eine Figur ist punktsymmetrisch, wenn sie nach einer halben Drehung genauso aussieht. Dreh einfach dein Blatt auf den Kopf.", "Der Punkt, um den du drehst, heißt Symmetriezentrum Z."] },
          { titel: "Das Zentrum finden", bild: bildDrehung, text: ["Verbinde zwei Ecken, die sich genau gegenüberliegen. Mach das noch einmal mit zwei anderen Ecken.", "Wo sich die Linien schneiden, liegt Z. Z ist immer genau in der Mitte."] },
          { titel: "An einem Punkt spiegeln", bild: bildPunktGeo, text: ["1. Leg die lange Kante durch A und Z, die 0 genau auf Z.", "2. Lies den Abstand von A zu Z ab.", "3. Mach auf der anderen Seite von Z im gleichen Abstand den Punkt A'."] },
          { titel: "Mit Kästchen zählen", bild: bildPunktSp, text: ["Von A(1|2) zu Z(5|4) geht es 4 nach rechts und 2 nach oben. Noch einmal dasselbe von Z aus: A'(9|6).", "So kannst du deine Zeichnung jedes Mal prüfen."] },
          { titel: "Achse oder Punkt?", bild: bildVergleich, text: ["Am Punkt gespiegelt: Das Bild steht auf dem Kopf, wie nach einer halben Drehung.", "An der Geraden gespiegelt: Das Bild ist umgeklappt, wie im Spiegel. Lies in der Arbeit genau, was gefragt ist."] },
          { titel: "Check", check: { frage: "Wo liegt Z bei einem Punkt A und seinem Spiegelpunkt A'?", antwort: "genau in der Mitte zwischen A und A'", falsch: ["auf A'", "irgendwo neben der Verbindung"], erklaerung: "Z halbiert die Strecke von A nach A'." } },
        ],
        karten: [
          { typ: "zentrum", id: "f-zentrum", kann: "k41", titel: "Das Symmetriezentrum finden" },
          { typ: "spiegeln", id: "f-spiegel-punkt", kann: "k42", titel: "An einem Punkt spiegeln", art: "punkt" },
          { typ: "symart", id: "f-symart", kann: "k41", titel: "Achsensymmetrisch, punktsymmetrisch oder beides?" },
          { typ: "spiegelfehler", id: "f-punkt-fehler", kann: "k42", titel: "Detektiv: Wurde an Z richtig gespiegelt?", art: "punkt" },
          { typ: "wahr", id: "f-jede-punkt-achse", kann: "k41", satz: "Jede punktsymmetrische Figur ist auch achsensymmetrisch.", wahr: false, korrektur: "Ein Parallelogramm ist punktsymmetrisch, hat aber meistens keine Symmetrieachse." },
          { typ: "papier", id: "f-papier-punkt", kann: "k42", titel: "Auf Papier: Viereck an Z spiegeln", form: "punkt", ecken: 4 },
          { typ: "gruppen", id: "f-buchstaben-punkt", kann: "k41", frageWahl: "Ist der Druckbuchstabe punktsymmetrisch?", frageAntippen: "Tippe alle Druckbuchstaben an:", gruppen: { "punktsymmetrisch": ["N", "S", "Z", "H", "X", "O"], "nicht punktsymmetrisch": ["A", "F", "T", "L", "E", "M"] }, tipp: "Dreh dein Gerät in Gedanken auf den Kopf. Sieht der Buchstabe noch genauso aus?" },
          { typ: "begriff", id: "f-symmetriezentrum", kann: "k41", begriff: "das Symmetriezentrum", bedeutung: "Der Punkt Z, um den man eine punktsymmetrische Figur halb dreht. Er liegt immer in der Mitte.", auch: ["Spiegelzentrum", "das Spiegelzentrum"] },
          { typ: "frage", id: "f-quadrat-beides", kann: "k41", frage: "Welche Figur ist achsensymmetrisch und auch punktsymmetrisch?", antwort: "Quadrat", falsch: ["gleichschenkliges Dreieck", "Pfeil nach oben", "Herz"], erklaerung: "Das Quadrat hat 4 Symmetrieachsen und sieht nach einer halben Drehung gleich aus." },
          { typ: "luecke", id: "f-punkt-luecke", kann: "k42", titel: "Setze die Wörter ein.", text: "Beim Spiegeln an Z liegt Z genau in der {Mitte} von A und A'. Das Bild sieht aus wie nach einer {halben} Drehung.", extra: ["Ecke", "ganzen"] },
          { typ: "papier", id: "f-papier-punkt3", kann: "k42", titel: "Auf Papier: Dreieck an Z spiegeln", form: "punkt", ecken: 3 },
          { typ: "papier", id: "f-schatz", kann: "k42", titel: "Boss: Finde den Schatz", form: "schatz" },
          { typ: "auftrag", id: "f-a-windrad", art: "basteln", titel: "Windrad", text: "Bastle aus einem quadratischen Blatt ein Windrad: von den Ecken aus Richtung Mitte einschneiden, jede zweite Spitze zur Mitte klappen, feststecken. Dreh es halb: Sieht es noch genauso aus?" },
        ],
      },
      {
        id: "vierecke", name: "Besondere Vierecke", icon: "🏠", buch: "Seite 62 bis 65",
        warum: { frage: "Ist ein Quadrat auch ein Rechteck?", text: "Ja! Ein Quadrat hat alles, was ein Rechteck braucht, und noch mehr. Beim Haus der Vierecke siehst du, wer zu wem gehört. So kannst du in der Arbeit jede Begründung schreiben." },
        fakten: ["Ein Quadrat hört auf sechs Namen: Quadrat, Rechteck, Raute, Parallelogramm, Drachenviereck und Trapez.", "Ecken beschriftet man gegen den Uhrzeigersinn: A, B, C, D.", "Fliesen können Quadrate, Rechtecke, Rauten oder Parallelogramme sein. Alle passen ohne Lücke aneinander."],
        kann: [
          { id: "k51", text: "Besondere Vierecke erkennen und benennen" },
          { id: "k52", text: "Vierecke zeichnen, zum Beispiel Parallelogramme" },
        ],
        pruefung: [{ k: "f-viereck", m: "viereck-wahl", p: 1 }, { k: "f-viereck", m: "viereck-namen", p: 3, a: true }, { k: "f-ergaenze", m: "ergaenze-setzen", p: 2, a: true }, { k: "f-raute-quadrat", m: "wahr", p: 1 }, { k: "f-papier-viereck", m: "papier", p: 3, a: true }],
        erklaerung: [
          { titel: "Das Haus der Vierecke", bild: bildHaus, text: ["Je weiter oben, desto mehr Eigenschaften. Ganz oben wohnt das Quadrat.", "Jedes Viereck heißt auch so wie alle Zimmer, die du von dort nach unten erreichst. Von der Raute kommst du zum Drachenviereck und zum Parallelogramm, und von da zum Trapez. Vom Rechteck kommst du nur gerade nach unten: Ein Rechteck ist kein Drachenviereck."] },
          { titel: "Woran du sie erkennst", text: ["Quadrat: vier gleich lange Seiten, vier rechte Winkel. Rechteck: vier rechte Winkel. Raute: vier gleich lange Seiten.", "Parallelogramm: Gegenüberliegende Seiten sind parallel."] },
          { titel: "Trapez und Drachenviereck", bild: bildTrennung, text: ["Trapez: Zwei gegenüberliegende Seiten sind parallel.", "Drachenviereck: Jeweils zwei benachbarte Seiten sind gleich lang, wie beim Papierdrachen."] },
          { titel: "Ein Parallelogramm zeichnen", bild: bildPgZeichnen, text: ["1. Zeichne AB. 2. Zeichne BC schräg nach oben. 3. Zeichne die Parallele zu AB durch C und die Parallele zu BC durch A. Wo sie sich treffen, ist D.", "Deshalb musst du Parallelen sicher zeichnen können. Das ist Station 1."] },
          { titel: "Sätze mit «jedes»", text: ["«Jedes Quadrat ist eine Raute.» Stimmt, denn alle vier Seiten sind gleich lang.", "«Jede Raute ist ein Quadrat.» Stimmt nicht. Ein Gegenbeispiel reicht: eine schiefe Raute ohne rechte Winkel."] },
          { titel: "Check", check: { frage: "Welcher Satz stimmt?", antwort: "Jedes Rechteck ist ein Parallelogramm.", falsch: ["Jedes Parallelogramm ist ein Rechteck.", "Jedes Trapez ist ein Quadrat."], erklaerung: "Beim Rechteck sind gegenüberliegende Seiten immer parallel. Umgekehrt hat ein Parallelogramm nicht immer rechte Winkel." } },
        ],
        karten: [
          { typ: "viereck", id: "f-viereck", kann: "k51", titel: "Wie heißt das Viereck?" },
          { typ: "ergaenze", id: "f-ergaenze", kann: "k52", titel: "Die vierte Ecke finden" },
          { typ: "paare", id: "f-viereck-paare", kann: "k51", titel: "Welche Eigenschaft passt genau?", paare: [["Quadrat", "vier gleich lange Seiten und vier rechte Winkel"], ["Rechteck", "vier rechte Winkel, Seiten verschieden lang"], ["Raute", "vier gleich lange Seiten, keine rechten Winkel"], ["Trapez", "nur ein Paar paralleler Seiten"]] },
          { typ: "wahr", id: "f-raute-quadrat", kann: "k51", satz: "Jede Raute ist ein Quadrat.", wahr: false, korrektur: "Eine Raute muss keine rechten Winkel haben. Umgekehrt stimmt es: Jedes Quadrat ist eine Raute." },
          { typ: "papier", id: "f-papier-viereck", kann: "k52", titel: "Auf Papier: Viereck mit Maßen zeichnen", form: "viereck" },
          { typ: "wahr", id: "f-quadrat-rechteck", kann: "k51", satz: "Jedes Quadrat ist auch ein Rechteck.", wahr: true, erklaerung: "Stimmt. Ein Quadrat hat vier rechte Winkel, mehr braucht ein Rechteck nicht." },
          { typ: "begriff", id: "f-raute", kann: "k51", begriff: "die Raute", bedeutung: "Viereck mit vier gleich langen Seiten. Rechte Winkel braucht es nicht." },
          { typ: "begriff", id: "f-parallelogramm", kann: "k51", begriff: "das Parallelogramm", bedeutung: "Viereck, bei dem gegenüberliegende Seiten jeweils parallel sind." },
          { typ: "begriff", id: "f-drachen", kann: "k51", begriff: "das Drachenviereck", bedeutung: "Viereck, bei dem jeweils zwei benachbarte Seiten gleich lang sind.", auch: ["Drachen", "der Drachen"] },
          { typ: "begriff", id: "f-trapez", kann: "k51", begriff: "das Trapez", bedeutung: "Viereck mit zwei gegenüberliegenden Seiten, die parallel sind." },
          { typ: "wahr", id: "f-trapez-pg", kann: "k51", satz: "Jedes Trapez ist ein Parallelogramm.", wahr: false, korrektur: "Beim Trapez müssen nur zwei Seiten parallel sein, beim Parallelogramm beide Paare. Umgekehrt stimmt es: Jedes Parallelogramm ist ein Trapez." },
          { typ: "frage", id: "f-vier-achsen", kann: "k51", frage: "Welches Viereck hat immer genau 4 Symmetrieachsen?", antwort: "Quadrat", falsch: ["Rechteck", "Raute", "Trapez"], erklaerung: "Das Quadrat: zwei Achsen durch die Seitenmitten und zwei Diagonalen." },
          { typ: "frage", id: "f-uhrzeiger", kann: "k52", frage: "Wie beschriftet man die Ecken eines Vierecks?", antwort: "A, B, C, D gegen den Uhrzeigersinn", falsch: ["A, B, C, D im Uhrzeigersinn", "von oben nach unten", "mit kleinen Buchstaben"], erklaerung: "Große Buchstaben für die Ecken, gegen den Uhrzeigersinn. Kleine Buchstaben sind für die Seiten." },
          { typ: "papier", id: "f-papier-pg", kann: "k52", titel: "Auf Papier: noch ein Parallelogramm", form: "viereck", arten: ["Parallelogramm"] },
          { typ: "auftrag", id: "f-a-jagd", art: "forschen", titel: "Viereck-Jagd", text: "Such in der Wohnung ein Quadrat, ein Rechteck, ein Parallelogramm und ein Trapez. Lampenschirme und Taschen sind gute Verstecke. Findest du sogar eine Raute?" },
        ],
      },
      {
        id: "kreise", name: "Kreise", icon: "🎯", buch: "Seite 66 bis 68",
        warum: { frage: "{hund} ist an einer 3 Meter langen Leine am Baum angebunden. Welche Form hat der Platz zum Schnüffeln?", text: "Ein Kreis. Der Baum ist der Mittelpunkt, die Leine ist der Radius. Genau so arbeitet dein Zirkel: Die Spitze ist der Baum, die Mine läuft im gleichen Abstand rundherum." },
        fakten: ["Der Mittelkreis auf dem Fußballfeld hat einen Radius von 9,15 Metern.", "Runde Gullydeckel können nicht in den Schacht fallen, egal wie man sie dreht. Eckige schon.", "Alle Durchmesser eines Kreises sind gleich lang."],
        kann: [
          { id: "k61", text: "Mittelpunkt, Radius und Durchmesser kennen" },
          { id: "k62", text: "Kreise ins Koordinatensystem zeichnen" },
        ],
        pruefung: [{ k: "f-kreis-rechnen", m: "kreis-rechnen", p: 1, a: true }, { k: "f-kreis-zeichnen", m: "kreis-setzen", p: 2, a: true }, { k: "f-kreis-lage", m: "kreislage-kopf", p: 2 }, { k: "f-papier-kreis", m: "papier", p: 3, a: true }, { k: "f-papier-zwei", m: "papier", p: 3 }],
        erklaerung: [
          { titel: "Die drei Begriffe", bild: bildKreis, text: ["Der Mittelpunkt M ist genau in der Mitte. Der Radius r geht von M bis zum Rand.", "Der Durchmesser d geht von Rand zu Rand durch M. Er ist doppelt so lang: d = 2 · r."] },
          { titel: "Einen Kreis zeichnen", text: ["1. Trag den Mittelpunkt M ein.", "2. Stell den Zirkel am Geodreieck genau auf den Radius ein. Steht in der Aufgabe der Durchmesser? Dann erst halbieren!", "3. Spitze in M stecken, am Griff anfassen und rundherum drehen. Leg ein Heft darunter, dann rutscht nichts."] },
          { titel: "Auf, innerhalb, außerhalb", bild: bildLage, text: ["A liegt auf dem Kreis: genau auf der Linie. B liegt innerhalb, C liegt außerhalb.", "Es kommt nur auf den Abstand zu M an: gleich dem Radius, kleiner oder größer."] },
          { titel: "Zwei Kreise", bild: bildZwei, text: ["Wo sich zwei Kreise schneiden, sind die Punkte von P genau 3 cm und von Q genau 2 cm entfernt.", "So findest du mit dem Zirkel Punkte, die zwei Abstände gleichzeitig haben."] },
          { titel: "Check", check: { frage: "Du sollst einen Kreis mit dem Durchmesser 8 cm zeichnen. Wie weit stellst du den Zirkel ein?", antwort: "4 cm", falsch: ["8 cm", "16 cm"], erklaerung: "Der Zirkel braucht den Radius, und der ist die Hälfte vom Durchmesser." } },
        ],
        karten: [
          { typ: "kreisname", id: "f-kreis-name", kann: "k61", titel: "Teile des Kreises" },
          { typ: "kreiszeichnen", id: "f-kreis-zeichnen", kann: "k62", titel: "Kreis zeichnen" },
          { typ: "kreisrechnen", id: "f-kreis-rechnen", kann: "k61", titel: "Radius und Durchmesser" },
          { typ: "kreislage", id: "f-kreis-lage", kann: "k62", titel: "Auf, innerhalb oder außerhalb?" },
          { typ: "frage", id: "f-zirkel", kann: "k61", frage: "Ein Kreis soll den Durchmesser 10 cm haben. Wie weit stellst du den Zirkel ein?", antwort: "5 cm", falsch: ["10 cm", "20 cm", "2,5 cm"], erklaerung: "Der Zirkel wird immer auf den Radius eingestellt: 10 : 2 = 5 cm." },
          { typ: "papier", id: "f-papier-kreis", kann: "k62", titel: "Auf Papier: Kreis im Koordinatensystem", form: "kreis" },
          { typ: "begriff", id: "f-radius", kann: "k61", begriff: "der Radius", bedeutung: "Die Strecke vom Mittelpunkt bis zur Kreislinie." },
          { typ: "begriff", id: "f-durchmesser", kann: "k61", begriff: "der Durchmesser", bedeutung: "Die Strecke durch den Mittelpunkt, von Rand zu Rand. Doppelt so lang wie der Radius." },
          { typ: "begriff", id: "f-mittelpunkt", kann: "k61", begriff: "der Mittelpunkt", bedeutung: "Der Punkt M, der von allen Punkten der Kreislinie gleich weit entfernt ist." },
          { typ: "wahr", id: "f-radius-doppelt", kann: "k61", satz: "Der Radius ist doppelt so lang wie der Durchmesser.", wahr: false, korrektur: "Umgekehrt: Der Durchmesser ist doppelt so lang wie der Radius." },
          { typ: "papier", id: "f-papier-zwei", kann: "k62", titel: "Auf Papier: zwei Kreise", form: "zweikreise" },
          { typ: "auftrag", id: "f-a-leine", art: "bewegen", titel: "Riesenkreis", text: "Bau draußen einen Riesenzirkel: Einer hält eine Schnur in der Mitte fest, der andere läuft mit gespannter Schnur rundherum. Wie lang ist dein Radius in Metern? Und der Durchmesser?" },
        ],
      },
    ],
  });
})(typeof window !== "undefined" ? window : globalThis);
