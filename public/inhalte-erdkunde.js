// Erdkunde (Geographie) Klasse 5, Gymnasium Baden-Württemberg.
// Bildungsplan 2016, 3.1.1.1 Grundlagen der Orientierung: Lage, Größe und Form von Kontinenten und Ozeanen,
// Äquator, Nord- und Südhalbkugel, Pole. Die Weltkarte kommt aus weltkarte.js und karte.js.
(function (root) {
  const F = root.LN_FAECHER || (root.LN_FAECHER = []);
  const K = root.LN_KARTE;
  const karte = (o) => (K ? K.svg(o) : "");
  const TEXT = "#2a2540";

  // Windrose für «Nie Ohne Seife Waschen»
  const windrose = `<svg viewBox="0 0 640 230" role="img" aria-label="Windrose"><rect width="640" height="230" rx="14" fill="#fffdf8"/>` +
    `<g transform="translate(320 115)"><circle r="78" fill="#eef7fb" stroke="#8fbfd3" stroke-width="2"/>` +
    `<path d="M0 -70 L12 -12 L0 0 Z" fill="#F2773A"/><path d="M0 -70 L-12 -12 L0 0 Z" fill="#c95b26"/>` +
    `<path d="M0 70 L12 12 L0 0 Z" fill="#8C7BEA"/><path d="M0 70 L-12 12 L0 0 Z" fill="#6b5bd6"/>` +
    `<path d="M70 0 L12 12 L0 0 Z" fill="#8C7BEA"/><path d="M70 0 L12 -12 L0 0 Z" fill="#6b5bd6"/>` +
    `<path d="M-70 0 L-12 12 L0 0 Z" fill="#8C7BEA"/><path d="M-70 0 L-12 -12 L0 0 Z" fill="#6b5bd6"/></g>` +
    [["N", 320, 22, "Nie"], ["O", 420, 121, "Ohne"], ["S", 320, 222, "Seife"], ["W", 220, 121, "Waschen"]].map(([b, x, y, w]) =>
      `<text x="${x}" y="${y}" text-anchor="middle" font-family="Sora, system-ui, sans-serif" font-size="22" font-weight="800" fill="${TEXT}">${b}</text>` +
      `<text x="${b === "O" ? x + 26 : b === "W" ? x - 26 : x + 38}" y="${y}" text-anchor="${b === "W" ? "end" : "start"}" font-family="Sora, system-ui, sans-serif" font-size="17" fill="#c95b26">${w}</text>`).join("") +
    `</svg>`;

  F.push({
    id: "erdkunde",
    name: "Erdkunde",
    kurz: "Erdkunde",
    icon: "🌍",
    arbeit: { titel: "Erdkunde: Kontinente und Ozeane", datum: null },
    themen: [
      {
        id: "kontinente",
        name: "Die sieben Kontinente",
        icon: "🗺️",
        warum: { frage: "Woher kommen die Vorfahren von {hund3}?", text: "Die Vorfahren der Labradore lebten auf der Insel Neufundland in Kanada, also in Nordamerika. Fischer brachten die Hunde über den Atlantik nach England, dort wurde die Rasse gezüchtet. Wer die Kontinente kennt, kann solche Reisen auf der Weltkarte mit dem Finger nachfahren." },
        fakten: [
          "In Asien leben mehr als die Hälfte aller Menschen der Erde.",
          "Afrika ist so groß, dass die USA, China und Indien zusammen hineinpassen würden.",
          "Den kältesten Wert auf der Erde hat man in der Antarktis gemessen: minus 89,2 Grad.",
          "Russland und die Türkei liegen auf zwei Kontinenten gleichzeitig, in Europa und in Asien.",
        ],
        erklaerung: [
          { titel: "Sieben Kontinente", bild: karte({ bunt: true, beschriftung: [1, 2, 3, 4, 5, 6, 7] }), text: ["Ein Kontinent ist ein riesiges zusammenhängendes Stück Land. Die Erde hat sieben davon: Asien, Afrika, Nordamerika, Südamerika, Antarktis, Europa und Australien.", "Europa ist dein Kontinent. Auf der Weltkarte liegt er oben in der Mitte."] },
          { titel: "Von groß nach klein", text: ["Asien ist der größte Kontinent, Australien der kleinste. Die Reihenfolge: Asien, Afrika, Nordamerika, Südamerika, Antarktis, Europa, Australien.", "Eselsbrücke mit den Anfangsbuchstaben: «Alle Affen Niesen Sehr Ansteckend. Ekelhaft! Ahhh-tschi!»"] },
          { titel: "So erkennst du sie", bild: karte({ bunt: true, aequator: true }), text: ["Europa: Such den Stiefel! Italien sieht aus wie ein Stiefel, der Sizilien wie einen Fußball kickt.", "Afrika trägt den Äquator wie einen Gürtel um den Bauch. Nord- und Südamerika sind zwei Eiskugeln an einem dünnen Stiel. Australien ist die große Insel unten rechts, auf Englisch «Down Under», also «unten drunter».", "Ganz unten liegt die Antarktis, weiß vom Eis."] },
          { titel: "Check", check: { frage: "Welcher Kontinent ist der größte?", antwort: "Asien", falsch: ["Afrika", "Nordamerika"], erklaerung: "Asien ist der größte Kontinent. «Alle Affen Niesen …»: Das erste A ist Asien." } },
        ],
        karten: [
          {
            typ: "welt", id: "ko-karte", titel: "Die sieben Kontinente",
            frage: "Wie heißt der markierte Kontinent?", frageSchreiben: "Schreibe den Namen des markierten Kontinents.",
            gebiete: [
              { nr: 1, begriff: "Asien", tipp: "Der größte Kontinent. Er liegt rechts neben Europa und hängt mit Europa zusammen.", merk: "Asien ist der Riese: das erste A in «Alle Affen Niesen …»." },
              { nr: 2, begriff: "Afrika", tipp: "Er liegt unter Europa, auf der anderen Seite des Mittelmeers. Der Äquator läuft mitten hindurch.", merk: "Afrika trägt den Äquator als Gürtel." },
              { nr: 3, begriff: "Nordamerika", tipp: "Oben links auf der Karte. Hier liegt Kanada, die Heimat der Labradore.", merk: "Nord- und Südamerika: zwei Eiskugeln an einem dünnen Stiel. Die obere ist Nordamerika." },
              { nr: 4, begriff: "Südamerika", tipp: "Links unten, er wird nach unten immer schmaler wie eine Eistüte.", merk: "Südamerika sieht aus wie eine Eistüte, die nach unten tropft." },
              { nr: 5, begriff: "Antarktis", auch: ["Antarktika"], tipp: "Ganz unten am Südpol, weiß vom Eis.", merk: "Antarktis heißt «gegenüber der Arktis»: ganz unten statt ganz oben." },
              { nr: 6, begriff: "Europa", tipp: "Dein Kontinent! Oben in der Mitte der Karte, links neben Asien.", merk: "Europa erkennst du am Stiefel Italien." },
              { nr: 7, begriff: "Australien", auch: ["Australien und Ozeanien", "Ozeanien"], tipp: "Die große Insel unten rechts.", merk: "Australien: «Down Under», unten drunter rechts." },
            ],
          },
          { typ: "begriff", id: "ko-kontinent", begriff: "der Kontinent", bedeutung: "Ein riesiges zusammenhängendes Stück Land. Die Erde hat sieben davon.", auch: ["Erdteil", "der Erdteil"] },
          {
            typ: "reihe", id: "ko-groesse", titel: "Bringe die Kontinente in die richtige Reihenfolge: vom größten zum kleinsten.",
            schritte: ["Asien", "Afrika", "Nordamerika", "Südamerika", "Antarktis", "Europa", "Australien"],
            tipp: "Alle Affen Niesen Sehr Ansteckend. Ekelhaft! Ahhh-tschi!",
            merk: "«Alle Affen Niesen Sehr Ansteckend. Ekelhaft! Ahhh-tschi!» Asien, Afrika, Nordamerika, Südamerika, Antarktis, Europa, Australien.",
          },
          { typ: "frage", id: "ko-groesster", frage: "Welcher Kontinent ist der größte?", antwort: "Asien", falsch: ["Afrika", "Nordamerika", "Antarktis"], schreiben: true, erklaerung: "Asien ist der größte Kontinent. Fast ein Drittel allen Landes der Erde gehört zu Asien." },
          { typ: "frage", id: "ko-kleinster", frage: "Welcher Kontinent ist der kleinste?", antwort: "Australien", falsch: ["Europa", "Antarktis", "Südamerika"], erklaerung: "Australien ist der kleinste Kontinent, Europa der zweitkleinste. Das letzte «Ahhh-tschi!» ist Australien." },
          { typ: "frage", id: "ko-zahl", frage: "Wie viele Kontinente gibt es?", antwort: "7", falsch: ["5", "6", "8"], merk: "Sieben Zwerge, sieben Kontinente." },
          { typ: "frage", id: "ko-deutschland", frage: "Auf welchem Kontinent liegt Deutschland?", antwort: "Europa", falsch: ["Asien", "Afrika", "Nordamerika"] },
          { typ: "wahr", id: "ko-arktis", satz: "Die Arktis am Nordpol ist ein Kontinent.", wahr: false, korrektur: "Unter dem Eis der Arktis ist Meer, kein Land. Die Antarktis am Südpol ist ein Kontinent: Dort liegt das Eis auf Land.", merk: "Arktis: Eiswürfel im Wasserglas. Antarktis: Sahne auf einer Torte." },
          { typ: "wahr", id: "ko-russland", satz: "Russland liegt auf zwei Kontinenten.", wahr: true, erklaerung: "Stimmt. Der westliche Teil gehört zu Europa, der viel größere östliche Teil zu Asien. Dazwischen liegt das Uralgebirge." },
          { typ: "frage", id: "ko-ural", frage: "Zwischen welchen zwei Kontinenten liegt kein Meer, sondern das Uralgebirge als Grenze?", antwort: "Europa und Asien", falsch: ["Afrika und Australien", "Nordamerika und Europa", "Südamerika und Afrika"], erklaerung: "Europa und Asien hängen zusammen. Die Grenze ist das Uralgebirge in Russland." },
          {
            typ: "paare", id: "ko-tiere", titel: "Welches Tier lebt in freier Natur auf welchem Kontinent? Ordne zu.",
            paare: [["Känguru", "Australien"], ["Giraffe", "Afrika"], ["Großer Panda", "Asien"], ["Lama", "Südamerika"], ["Kaiserpinguin", "Antarktis"], ["Weißkopfseeadler", "Nordamerika"]],
            tipp: "Kängurus hüpfen «Down Under», Lamas leben in den Anden in Südamerika.",
          },
          {
            typ: "paare", id: "ko-bauwerke", titel: "Wo steht dieses Bauwerk? Ordne zu.",
            paare: [["Eiffelturm", "Europa"], ["Pyramiden von Gizeh", "Afrika"], ["Chinesische Mauer", "Asien"], ["Freiheitsstatue", "Nordamerika"], ["Oper von Sydney", "Australien"], ["Machu Picchu", "Südamerika"]],
            tipp: "Gizeh liegt in Ägypten, Machu Picchu in Peru, die Freiheitsstatue in New York.",
          },
          { typ: "auftrag", id: "ko-knete", art: "basteln", titel: "Kontinente aus Knete", text: "Forme die sieben Kontinente aus Ofenknete, jeden in einer anderen Farbe. Leg sie auf ein großes blaues Papier, das ist das Meer. Schaffst du es, sie richtig hinzulegen, ohne auf die Karte zu schauen? Danach mit einem Erwachsenen im Ofen härten, dann hast du ein Weltkarten-Puzzle." },
          { typ: "auftrag", id: "ko-leckerli", art: "bewegen", titel: "Leckerli-Weltreise", text: "Leg sieben Zettel mit den Kontinenten so auf den Boden, wie sie auf der Weltkarte liegen. Ein Erwachsener versteckt ein Leckerli unter Nordamerika, der Heimat der Labradore. Darf {hund} suchen? Danach bist du dran: Jemand ruft einen Kontinent, und du hüpfst so schnell wie möglich hin." },
          { typ: "auftrag", id: "ko-etiketten", art: "forschen", titel: "Woher kommen deine Sachen?", text: "Schau bei fünf Sachen zu Hause aufs Etikett: Banane, T-Shirt, Spielzeug, Schokolade, Turnschuhe. Aus welchem Land kommen sie? Such jedes Land auf dem Globus oder der Weltkarte. Auf welchem Kontinent liegt es?" },
        ],
      },
      {
        id: "ozeane",
        name: "Ozeane und Meere",
        icon: "🌊",
        warum: { frage: "Wie kommt eine Banane aus Südamerika in euren Supermarkt?", text: "Mit dem Schiff, quer über den Atlantik. Fast alles, was weit weg hergestellt wird, reist über die Ozeane: Bananen, Spielzeug, Turnschuhe. Wer weiß, wo die Ozeane liegen, versteht die Wege der Welt." },
        fakten: [
          "Etwa 7 von 10 Teilen der Erdoberfläche sind Meer. Deshalb heißt die Erde auch «der blaue Planet».",
          "Der Pazifik ist größer als alle Kontinente zusammen.",
          "Die tiefste Stelle im Meer liegt im Pazifik und ist fast 11 000 Meter tief. Der Mount Everest würde ganz darin verschwinden.",
          "Der Atlantik wird jedes Jahr ein paar Zentimeter breiter, ungefähr so schnell, wie deine Fingernägel wachsen.",
        ],
        erklaerung: [
          { titel: "Die großen Meere", bild: karte({ bunt: true, beschriftung: [11, 12, 13, 14, 15] }), text: ["Zwischen den Kontinenten liegen drei riesige Ozeane: der Pazifik, der Atlantik und der Indische Ozean.", "Dazu kommen zwei eiskalte Meere an den Polen: das Nordpolarmeer und das Südpolarmeer. Manche Bücher zählen sie als eigene Ozeane mit, dann sind es fünf."] },
          { titel: "Der Riese taucht zweimal auf", bild: karte({ markiert: 11, beschriftung: [11] }), text: ["Der Pazifik ist so groß, dass er auf der Weltkarte zweimal auftaucht: links und rechts. Er passt nicht in einem Stück aufs Bild.", "Auf einem Globus siehst du: Es ist ein einziger Ozean, zwischen Amerika auf der einen und Asien und Australien auf der anderen Seite."] },
          { titel: "Eselsbrücken", text: ["Atlantik: das A-Meer zwischen lauter A's. Links Amerika, rechts Afrika (und Europa).", "Indischer Ozean: Indien streckt seinen großen Zeh ins Wasser und testet, ob es warm ist. Ist es! Der Indische Ozean ist der wärmste Ozean.", "Nach der Größe: «Papa Angelt In Socken. Nachts!» Pazifik, Atlantik, Indischer Ozean, Südpolarmeer, Nordpolarmeer."] },
          { titel: "Check", check: { frage: "Welcher Ozean liegt zwischen Amerika und Europa?", antwort: "Atlantik", falsch: ["Pazifik", "Indischer Ozean"], erklaerung: "Der Atlantik ist das A-Meer zwischen Amerika auf der einen und Europa und Afrika auf der anderen Seite." } },
        ],
        karten: [
          {
            typ: "welt", id: "oz-karte", titel: "Ozeane und Polarmeere",
            frage: "Wie heißt das markierte Meer?", frageSchreiben: "Schreibe den Namen des markierten Meeres.",
            gebiete: [
              { nr: 11, begriff: "Pazifik", auch: ["Pazifischer Ozean", "Stiller Ozean"], tipp: "Der größte Ozean. Er taucht auf der Karte zweimal auf: ganz links und ganz rechts.", merk: "Der Pazifik ist der Riese, der nicht in einem Stück aufs Bild passt." },
              { nr: 12, begriff: "Atlantik", auch: ["Atlantischer Ozean"], tipp: "Er liegt zwischen Amerika und Europa mit Afrika.", merk: "Atlantik: das A-Meer zwischen Amerika und Afrika." },
              { nr: 13, begriff: "Indischer Ozean", auch: ["Indik"], tipp: "Er liegt unter Indien, zwischen Afrika und Australien.", merk: "Indien streckt den großen Zeh in den Indischen Ozean." },
              { nr: 14, begriff: "Nordpolarmeer", auch: ["Arktischer Ozean", "Arktisches Meer"], tipp: "Ganz oben, rund um den Nordpol. Hier leben Eisbären.", merk: "Nordpolarmeer: oben, Eisbären." },
              { nr: 15, begriff: "Südpolarmeer", auch: ["Südlicher Ozean", "Antarktischer Ozean"], tipp: "Ganz unten, rund um die Antarktis. Hier schwimmen Pinguine.", merk: "Südpolarmeer: unten, Pinguine." },
            ],
          },
          { typ: "begriff", id: "oz-ozean", begriff: "der Ozean", bedeutung: "Ein riesiges, offenes Meer zwischen den Kontinenten. Die drei großen heißen Pazifik, Atlantik und Indischer Ozean.", auch: ["Weltmeer", "das Weltmeer"] },
          {
            typ: "reihe", id: "oz-groesse", titel: "Bringe die Meere in die richtige Reihenfolge: vom größten zum kleinsten.",
            schritte: ["Pazifik", "Atlantik", "Indischer Ozean", "Südpolarmeer", "Nordpolarmeer"],
            tipp: "Papa Angelt In Socken. Nachts!",
            merk: "«Papa Angelt In Socken. Nachts!» Pazifik, Atlantik, Indischer Ozean, Südpolarmeer, Nordpolarmeer.",
          },
          { typ: "frage", id: "oz-groesster", frage: "Welcher Ozean ist der größte?", antwort: "Pazifik", falsch: ["Atlantik", "Indischer Ozean", "Nordpolarmeer"], schreiben: true, erklaerung: "Der Pazifik ist der größte Ozean, größer als alle Kontinente zusammen." },
          { typ: "frage", id: "oz-atlantik", frage: "Welcher Ozean liegt zwischen Amerika und Europa?", antwort: "Atlantik", falsch: ["Pazifik", "Indischer Ozean", "Südpolarmeer"], merk: "Atlantik: das A-Meer zwischen Amerika und Afrika." },
          { typ: "frage", id: "oz-indisch", frage: "Welcher Ozean liegt zwischen Afrika und Australien?", antwort: "Indischer Ozean", falsch: ["Pazifik", "Atlantik", "Nordpolarmeer"], merk: "Indien streckt den großen Zeh in den Indischen Ozean." },
          { typ: "frage", id: "oz-pazifik", frage: "Welcher Ozean liegt zwischen Asien und Amerika?", antwort: "Pazifik", falsch: ["Atlantik", "Indischer Ozean", "Südpolarmeer"], erklaerung: "Der Pazifik. Auf der Weltkarte liegt er links von Amerika und rechts von Asien, auf dem Globus ist es ein einziges Meer." },
          { typ: "frage", id: "oz-mittelmeer", frage: "Welches Meer liegt zwischen Europa und Afrika?", antwort: "Mittelmeer", falsch: ["Nordsee", "Ostsee", "Nordpolarmeer"], warum: "Dort fahren viele Familien im Sommer hin, zum Beispiel nach Italien, Spanien oder Kroatien.", erklaerung: "Das Mittelmeer liegt mitten zwischen Europa und Afrika. Es gehört zum Atlantik und ist durch eine schmale Meerenge bei Gibraltar mit ihm verbunden." },
          { typ: "wahr", id: "oz-riese", satz: "Der Pazifik ist größer als alle Kontinente zusammen.", wahr: true, erklaerung: "Stimmt. Alle Kontinente würden zusammen in den Pazifik passen, und es wäre noch Platz übrig." },
          { typ: "wahr", id: "oz-eisbaer", satz: "Eisbären und Pinguine leben am selben Pol.", wahr: false, korrektur: "Eisbären leben im Norden rund um das Nordpolarmeer, Pinguine im Süden. In freier Natur begegnen sie sich nie.", merk: "Eisbären oben, Pinguine unten. Ein hungriger Eisbär müsste fast 20 000 Kilometer schwimmen, um einen Pinguin zu treffen." },
          { typ: "wahr", id: "oz-zweimal", satz: "Auf einer Weltkarte mit Europa in der Mitte siehst du den Pazifik zweimal: links und rechts.", wahr: true, erklaerung: "Stimmt. Er ist so groß, dass die Karte ihn in zwei Teile schneidet. Auf dem Globus ist es ein einziges Meer." },
          { typ: "auftrag", id: "oz-schwimmen", art: "bewegen", titel: "Ozean-Schwimmen im Trockenen", text: "Für jedes Meer eine Bewegung, der Größe nach: Pazifik 10 riesige Kraul-Züge, Atlantik 8 Brustschwimm-Züge, Indischer Ozean 6 Hampelmänner (er ist der wärmste), Südpolarmeer und Nordpolarmeer jeweils 5 Sekunden bibbern wie ein Eiswürfel. Sag bei jeder Bewegung laut den Namen." },
          { typ: "auftrag", id: "oz-schiff", art: "forschen", titel: "Die Reise der Banane", text: "Schau beim Einkaufen auf den Aufkleber einer Banane. Aus welchem Land kommt sie? Such das Land auf der Weltkarte und fahr mit dem Finger den Weg des Schiffs bis nach Deutschland nach. Über welchen Ozean fährt es?" },
          { typ: "auftrag", id: "oz-schuessel", art: "basteln", titel: "Meere im Backblech", text: "Leg deine Knete-Kontinente auf ein Backblech und gieß vorsichtig ein bisschen blau gefärbtes Wasser dazwischen. Steck kleine Papierfähnchen mit den Namen der Ozeane ins Wasser. Wo ist am meisten Platz? Das ist der Pazifik." },
        ],
      },
      {
        id: "lage",
        name: "Wo liegt was?",
        icon: "📍",
        warum: { frage: "Warum feiern Kinder in Australien Weihnachten oft am Strand?", text: "Weil Australien auf der Südhalbkugel liegt. Wenn bei uns Winter ist, ist dort Sommer. Der Äquator teilt die Erde in zwei Hälften, und die Jahreszeiten sind auf beiden Hälften vertauscht." },
        fakten: [
          "Der Äquator ist rund 40 000 Kilometer lang. Bei Gassi-Runden von 2 Kilometern müsstest du 20 000 Mal mit {hund3} gehen, um einmal herumzukommen.",
          "Am Nordpol gibt es kein Land, nur Meer mit einer dicken Eisschicht darauf.",
          "Das Eis der Antarktis ist an manchen Stellen über 4 Kilometer dick.",
        ],
        erklaerung: [
          { titel: "Der Äquator", bild: karte({ bunt: true, aequator: true, pole: true }), text: ["Der Äquator ist eine gedachte Linie genau um die Mitte der Erde, wie ein Gürtel. Oben ist die Nordhalbkugel, unten die Südhalbkugel.", "Ganz oben liegt der Nordpol, ganz unten der Südpol. Deutschland liegt auf der Nordhalbkugel."] },
          { titel: "Norden ist oben", bild: windrose, text: ["Auf Karten ist Norden fast immer oben. Rechts ist Osten, unten Süden, links Westen.", "Eselsbrücke im Uhrzeigersinn: «Nie Ohne Seife Waschen»."] },
          { titel: "Wer liegt neben wem?", text: ["Afrika liegt südlich von Europa, dazwischen ist das Mittelmeer. Asien liegt östlich von Europa und hängt mit Europa zusammen.", "Links und rechts von Amerika liegen die beiden größten Ozeane: im Westen der Pazifik, im Osten der Atlantik. Afrika liegt zwischen Atlantik und Indischem Ozean."] },
          { titel: "Check", check: { frage: "Auf welcher Halbkugel liegt Australien?", antwort: "Südhalbkugel", falsch: ["Nordhalbkugel", "auf beiden"], erklaerung: "Australien liegt unterhalb des Äquators, also auf der Südhalbkugel. Darum ist dort Sommer, wenn bei uns Weihnachten ist." } },
        ],
        karten: [
          { typ: "begriff", id: "la-aequator", begriff: "der Äquator", bedeutung: "Gedachte Linie genau um die Mitte der Erde. Er teilt die Erde in Nordhalbkugel und Südhalbkugel.", merk: "Afrika trägt den Äquator wie einen Gürtel." },
          { typ: "begriff", id: "la-nordhalb", begriff: "die Nordhalbkugel", bedeutung: "Die Hälfte der Erde nördlich des Äquators. Hier liegt Deutschland." },
          { typ: "begriff", id: "la-suedhalb", begriff: "die Südhalbkugel", bedeutung: "Die Hälfte der Erde südlich des Äquators. Hier liegen Australien und die Antarktis." },
          { typ: "begriff", id: "la-nordpol", begriff: "der Nordpol", bedeutung: "Der nördlichste Punkt der Erde. Dort ist kein Land, sondern Meer mit Eis darauf." },
          { typ: "begriff", id: "la-suedpol", begriff: "der Südpol", bedeutung: "Der südlichste Punkt der Erde. Er liegt mitten auf dem Kontinent Antarktis." },
          { typ: "begriff", id: "la-globus", begriff: "der Globus", bedeutung: "Ein kleines, kugelrundes Modell der Erde. Anders als eine Karte zeigt er alles ohne Verzerrung." },
          {
            typ: "gruppen", id: "la-halbkugeln", frageWahl: "Wo liegt dieser Kontinent?", frageAntippen: "Tippe alle an, die hierhin gehören:",
            gruppen: { "nur auf der Nordhalbkugel": ["Europa", "Nordamerika"], "nur auf der Südhalbkugel": ["Australien", "Antarktis"], "auf beiden Halbkugeln": ["Afrika", "Südamerika"] },
            tipp: "Schau, ob der Äquator durch den Kontinent läuft. Wenn ja, liegt er auf beiden Halbkugeln.",
          },
          { typ: "frage", id: "la-dtl", frage: "Auf welcher Halbkugel liegt Deutschland?", antwort: "Nordhalbkugel", falsch: ["Südhalbkugel", "genau auf dem Äquator"] },
          { typ: "frage", id: "la-suedpol-kontinent", frage: "Welcher Kontinent liegt am Südpol?", antwort: "Antarktis", falsch: ["Australien", "Südamerika", "Afrika"], schreiben: true },
          { typ: "frage", id: "la-sueden", frage: "Welcher Kontinent liegt südlich von Europa, auf der anderen Seite des Mittelmeers?", antwort: "Afrika", falsch: ["Asien", "Südamerika", "Australien"] },
          { typ: "frage", id: "la-afrika", frage: "Zwischen welchen beiden Ozeanen liegt Afrika?", antwort: "Atlantik und Indischer Ozean", falsch: ["Pazifik und Atlantik", "Pazifik und Indischer Ozean", "Nordpolarmeer und Atlantik"], erklaerung: "Links von Afrika liegt der Atlantik, rechts der Indische Ozean." },
          { typ: "frage", id: "la-amerika", frage: "Welche Ozeane liegen links und rechts von Nordamerika?", antwort: "Pazifik und Atlantik", falsch: ["Atlantik und Indischer Ozean", "Pazifik und Indischer Ozean", "Südpolarmeer und Atlantik"], erklaerung: "Im Westen (links) der Pazifik, im Osten (rechts) der Atlantik." },
          { typ: "frage", id: "la-osten", frage: "Auf Karten ist Norden oben. Wo ist Osten?", antwort: "rechts", falsch: ["links", "unten"], merk: "«Nie Ohne Seife Waschen»: Norden, Osten, Süden, Westen im Uhrzeigersinn." },
          { typ: "wahr", id: "la-teilen", satz: "Der Äquator teilt die Erde in eine Nordhalbkugel und eine Südhalbkugel.", wahr: true },
          { typ: "wahr", id: "la-australien", satz: "Australien liegt auf der Nordhalbkugel.", wahr: false, korrektur: "Australien liegt südlich des Äquators, also auf der Südhalbkugel." },
          { typ: "wahr", id: "la-jahreszeit", satz: "Wenn bei uns Winter ist, ist in Australien Sommer.", wahr: true, erklaerung: "Stimmt. Auf der Südhalbkugel sind die Jahreszeiten genau umgekehrt." },
          { typ: "luecke", id: "la-luecke", text: "Der {Äquator} teilt die Erde in zwei Hälften. Deutschland liegt auf der {Nordhalbkugel}. Ganz unten am {Südpol} liegt der Kontinent Antarktis.", extra: ["Nordpol", "Südhalbkugel"] },
          { typ: "auftrag", id: "la-ball", art: "basteln", titel: "Dein eigener Globus", text: "Nimm einen alten Ball oder eine Orange. Mal mit einem Stift oder einem Streifen Klebeband den Äquator um die Mitte. Schreib oben N für Nordpol und unten S für Südpol. Mal dann grob Europa, Afrika und Australien drauf. Auf welcher Hälfte liegt was?" },
          { typ: "auftrag", id: "la-kompass", art: "forschen", titel: "Wo ist Norden?", text: "Such mit dem Handy-Kompass oder einem echten Kompass, wo bei dir zu Hause Norden ist. Aus welchem Fenster schaust du nach Süden? Auf welcher Seite geht morgens die Sonne auf? (Tipp: im Osten.)" },
          { typ: "auftrag", id: "la-nosw", art: "bewegen", titel: "Nie Ohne Seife Waschen", text: "Stell dich in die Mitte des Zimmers. Jemand ruft eine Himmelsrichtung, und du drehst dich dorthin und machst dabei eine Wasch-Bewegung: Norden Haare waschen, Osten Arme schrubben, Süden Füße waschen, Westen Rücken rubbeln. Wer lacht, muss von vorn anfangen." },
        ],
      },
    ],
  });
})(typeof window !== "undefined" ? window : globalThis);
