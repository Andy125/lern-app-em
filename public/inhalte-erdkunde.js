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


  // ================= Zusatzaufgabe: Europa, Länder und Hauptstädte =================
  // Nummern wie in europakarte.js. lage: wo das Land liegt (Tipp), merk: Eselsbrücke für die Hauptstadt.
  const EU = [
    { r: "mitte", nr: 101, land: "Deutschland", stadt: "Berlin", lage: "Mitten in Europa. Hier wohnst du!", merk: "In Berlin beißt du in einen Berliner. Vorsicht, Marmelade spritzt! Lustig: In Berlin selbst heißt das Gebäck «Pfannkuchen»." },
    { r: "mitte", nr: 102, land: "Österreich", stadt: "Wien", lage: "Südöstlich von Deutschland, mit vielen Alpen.", merk: "Wien wie Wiener Würstchen! Sie sind nach Wien benannt. Und in Wien heißen sie ausgerechnet «Frankfurter»." },
    { r: "mitte", nr: 103, land: "Schweiz", stadt: "Bern", lage: "Südlich von Deutschland, voller Berge und Seen.", merk: "Bern hat den Bären: Er steht im Wappen der Stadt, und im Bärenpark an der Aare wohnen echte Bären. Bär, Bern, brummt gern!" },
    { r: "mitte", nr: 104, land: "Liechtenstein", stadt: "Vaduz", lage: "Winzig klein zwischen der Schweiz und Österreich.", merk: "Vaduz klingt wie «Fahr du!». Liechtenstein ist nur etwa 25 Kilometer lang, mit dem Fahrrad bist du schnell einmal durch." },
    { r: "mitte", nr: 105, land: "Polen", stadt: "Warschau", lage: "Östlich von Deutschland, an der Ostsee.", merk: "Im Wappen von Warschau ist eine Meerjungfrau mit Schwert. Sie ruft: «Wahr! Schau!» Warschau." },
    { r: "mitte", nr: 106, land: "Tschechien", stadt: "Prag", lage: "Östlich von Deutschland, unter Polen.", merk: "Tschechien klingt wie Niesen: «Hatschechien!» Danach fragst du: «Prag mir mal ein Taschentuch?» In Prag steht eine der größten Burgen der Welt." },
    { r: "mitte", nr: 107, land: "Slowakei", stadt: "Bratislava", lage: "Östlich von Österreich, unter Polen.", merk: "Bratislava: Stell dir eine Bratwurst mit Lava-Senf vor. So scharf! Die Stadt liegt direkt an der Grenze zu Österreich und Ungarn." },
    { r: "mitte", nr: 108, land: "Ungarn", stadt: "Budapest", lage: "Südöstlich von Österreich, die Donau fließt mitten hindurch.", merk: "Budapest waren früher zwei Städte: Buda und Pest, links und rechts der Donau. Ungarn bauen eine Bude in Budapest." },
    { r: "west", nr: 111, land: "Frankreich", stadt: "Paris", lage: "Westlich von Deutschland, ein großes Land mit fast sechs Ecken.", merk: "Paris hat den Eiffelturm. Stell dir vor, {hund} steht ganz oben und bellt: «Wuff, Paris!»" },
    { r: "west", nr: 112, land: "Belgien", stadt: "Brüssel", lage: "Klein, zwischen Frankreich, den Niederlanden und Deutschland.", merk: "Rosenkohl heißt auf Englisch «Brussels sprouts», Brüsseler Sprossen! Belgien: Waffeln, Pommes und Rosenkohl aus Brüssel." },
    { r: "west", nr: 113, land: "Niederlande", stadt: "Amsterdam", landAuch: ["Holland"], lage: "Nordwestlich von Deutschland, flach und am Meer.", merk: "Amsterdam heißt so, weil der Fluss Amstel mit einem Damm gestaut wurde: Amstel plus Damm. Am Damm wohnen, Amsterdam!" },
    { r: "west", nr: 114, land: "Luxemburg", stadt: "Luxemburg", lage: "Ganz klein zwischen Belgien, Frankreich und Deutschland.", merk: "Faulenzer-Land: Land und Hauptstadt heißen gleich! Stell dir eine Luxus-Burg vor." },
    { r: "west", nr: 115, land: "Vereinigtes Königreich", stadt: "London", landAuch: ["Großbritannien", "England"], lage: "Die große Insel nordwestlich von Frankreich.", merk: "In London steht der Turm mit der Glocke Big Ben. Sie bimmelt: «Lon-don, Lon-don!»" },
    { r: "west", nr: 116, land: "Irland", stadt: "Dublin", lage: "Die kleinere Insel ganz im Westen.", merk: "Irland ist so grün, dass es «die grüne Insel» heißt. Ein Kobold zwinkert dir zu: «Du blinzelst ja!» Du-blin." },
    { r: "west", nr: 117, land: "Monaco", stadt: "Monaco", lage: "Ein Mini-Land an der Küste von Südfrankreich, am Mittelmeer.", merk: "Land und Stadt heißen gleich. Monaco ist das zweitkleinste Land der Welt, kleiner als manche Freizeitparks." },
    { r: "nord", nr: 121, land: "Dänemark", stadt: "Kopenhagen", lage: "Direkt nördlich von Deutschland.", merk: "LEGO kommt aus Dänemark! Bau dir einen Kopf an einen Haken: Kopenhagen. Am Hafen sitzt die kleine Meerjungfrau." },
    { r: "nord", nr: 122, land: "Norwegen", stadt: "Oslo", lage: "Im Westen der großen Halbinsel im Norden, mit langer Küste.", merk: "Oslo: «Oh, Schnee! Los!» In Oslo steht eine riesige Skisprungschanze, der Holmenkollen." },
    { r: "nord", nr: 123, land: "Schweden", stadt: "Stockholm", lage: "In der Mitte der großen Halbinsel im Norden.", merk: "Ruf {hund3} zu: «Hol den Stock!» Stock-holm!" },
    { r: "nord", nr: 124, land: "Finnland", stadt: "Helsinki", lage: "Ganz oben rechts, östlich von Schweden.", merk: "Im Sommer ist es in Helsinki fast die ganze Nacht hell: Hell-sinki! In Finnland gibt es rund drei Millionen Saunen." },
    { r: "nord", nr: 125, land: "Island", stadt: "Reykjavík", stadtAuch: ["Reykjavik"], lage: "Die einsame Insel weit oben im Atlantik.", merk: "Reykjavík heißt «Rauchbucht», wegen der dampfenden heißen Quellen. Sprich «Reik-ja-wik»: Rauch, ja, wie Kakao!" },
    { r: "nord", nr: 126, land: "Estland", stadt: "Tallinn", lage: "Das oberste der drei kleinen Länder an der Ostsee.", merk: "In Estland ist alles toll: Tall-inn! Die drei von oben: Estland, Lettland, Litauen. E, L, L wie «Esel lieben Lakritz»." },
    { r: "nord", nr: 127, land: "Lettland", stadt: "Riga", lage: "Das mittlere der drei kleinen Länder an der Ostsee.", merk: "Lettland klingt wie «letzter»: Der letzte Riegel liegt in Riga!" },
    { r: "nord", nr: 128, land: "Litauen", stadt: "Vilnius", lage: "Das unterste der drei kleinen Länder an der Ostsee.", merk: "Lila Tauben fliegen viel: Li-tauen, Viel-nius!" },
    { r: "sued", nr: 131, land: "Spanien", stadt: "Madrid", lage: "Das große Land auf der Halbinsel ganz im Südwesten.", merk: "Madrid liegt fast genau in der Mitte von Spanien. «Mama, drück mich!» Ma-drid." },
    { r: "sued", nr: 132, land: "Portugal", stadt: "Lissabon", lage: "Der schmale Streifen am Atlantik, links neben Spanien.", merk: "In Lissabon gibt es kleine Puddingtörtchen. Lies ein Bonbon-Rezept: Lissa-bon!" },
    { r: "sued", nr: 133, land: "Andorra", stadt: "Andorra la Vella", lage: "Winzig in den Bergen zwischen Spanien und Frankreich.", merk: "Fast wie das Land, nur mit «la Vella» hinten dran. Das heißt «die Alte»: Andorra, die Alte." },
    { r: "sued", nr: 134, land: "Italien", stadt: "Rom", lage: "Der Stiefel im Mittelmeer.", merk: "Alle Wege führen nach Rom! Rom liegt ungefähr in der Mitte des Stiefels." },
    { r: "sued", nr: 135, land: "San Marino", stadt: "San Marino", lage: "Ein Mini-Land mitten in Italien, auf einem Berg.", merk: "Land und Stadt heißen gleich. San Marino steckt in Italien wie ein Kern in der Kirsche." },
    { r: "sued", nr: 136, land: "Vatikanstadt", stadt: "Vatikanstadt", landAuch: ["Vatikan"], lage: "Das kleinste Land der Welt, mitten in Rom.", merk: "Land und Stadt sind dasselbe, und der Papst wohnt dort. Das ganze Land ist kleiner als ein großer Stadtpark." },
    { r: "sued", nr: 137, land: "Malta", stadt: "Valletta", lage: "Kleine Insel südlich von Sizilien, mitten im Mittelmeer.", merk: "Beide enden auf «ta»: Mal-ta, Vallet-ta. Ta-ta!" },
    { r: "sued", nr: 138, land: "Griechenland", stadt: "Athen", lage: "Ganz im Südosten, mit vielen Inseln.", merk: "In Athen hältst du den Atem an, so schön ist die Akropolis auf dem Hügel. Atem, Athen!" },
    { r: "sued", nr: 139, land: "Zypern", stadt: "Nikosia", lage: "Die Insel ganz im Osten des Mittelmeers.", merk: "Niko sitzt auf Zypern unter einer Zypresse: Nikosia! Zypern gehört zur EU, liegt aber schon fast neben Asien." },
    { r: "suedost", nr: 141, land: "Slowenien", stadt: "Ljubljana", lage: "Klein, zwischen Italien, Österreich und Kroatien.", merk: "Ljubljana klingt wie «Liebliana»: «ljub» bedeutet auf Slowenisch so viel wie «lieb». Im Wappen der Stadt sitzt ein Drache." },
    { r: "suedost", nr: 142, land: "Kroatien", stadt: "Zagreb", lage: "Wie ein Bumerang an der Adria, gegenüber von Italien.", merk: "Die Krawatte kommt aus Kroatien! «Sag, Reb, wo ist meine Krawatte?» Zagreb." },
    { r: "suedost", nr: 143, land: "Bosnien und Herzegowina", stadt: "Sarajevo", landAuch: ["Bosnien"], lage: "Im Bogen von Kroatien eingeklemmt.", merk: "«Sara, je, wo bist du?» Sara versteckt sich in Sarajevo zwischen den Bergen." },
    { r: "suedost", nr: 144, land: "Serbien", stadt: "Belgrad", lage: "In der Mitte des Balkans, östlich von Bosnien.", merk: "{hund} bellt gerade: Bell-grad!" },
    { r: "suedost", nr: 145, land: "Montenegro", stadt: "Podgorica", lage: "Klein an der Adria, unter Bosnien.", merk: "Montenegro heißt «Schwarzer Berg». Podgorica heißt ungefähr «unter dem Berg»: pod (unter) und gora (Berg)." },
    { r: "suedost", nr: 146, land: "Kosovo", stadt: "Pristina", stadtAuch: ["Priština", "Prishtina"], lage: "Klein und ohne Meer, zwischen Serbien, Albanien und Nordmazedonien.", merk: "Prima, Pristina! Kosovo ist einer der jüngsten Staaten Europas, unabhängig erst seit 2008." },
    { r: "suedost", nr: 147, land: "Nordmazedonien", stadt: "Skopje", lage: "Ohne Meer, nördlich von Griechenland.", merk: "Skopje klingt wie «Scooter»: Mit dem Autoscooter nach Skopje! Dort wurde Mutter Teresa geboren." },
    { r: "suedost", nr: 148, land: "Albanien", stadt: "Tirana", lage: "An der Adria, nördlich von Griechenland.", merk: "Auf Albaniens Flagge ist ein Adler mit zwei Köpfen. Der Adler isst Tiramisu in Tirana, mit zwei Löffeln!" },
    { r: "suedost", nr: 149, land: "Bulgarien", stadt: "Sofia", lage: "Am Schwarzen Meer, nördlich von Griechenland.", merk: "Sofia klingt wie Sofa: In Bulgarien legt sich Sofia aufs Sofa." },
    { r: "suedost", nr: 150, land: "Rumänien", stadt: "Bukarest", lage: "Am Schwarzen Meer, nördlich von Bulgarien.", merk: "In Rumänien steht das Schloss von Graf Dracula. «Buh!», ruft er in Bukarest." },
    { r: "ost", nr: 151, land: "Russland", stadt: "Moskau", lage: "Riesig im Osten, das größte Land der Welt.", merk: "Russland ist so groß, dass es bis nach Asien reicht. In Moskau Moos kauen? Igitt! Genau deshalb vergisst du es nie." },
    { r: "ost", nr: 152, land: "Belarus", stadt: "Minsk", landAuch: ["Weißrussland"], lage: "Zwischen Polen und Russland, ohne Meer.", merk: "Belarus heißt auf Deutsch auch Weißrussland. Bella, die weiße Maus, piepst: «Minsk, minsk!»" },
    { r: "ost", nr: 153, land: "Ukraine", stadt: "Kiew", stadtAuch: ["Kyjiw", "Kyiv"], lage: "Das große Land nördlich vom Schwarzen Meer.", merk: "Die Flagge ist blau und gelb: blauer Himmel über gelben Weizenfeldern. Kiew ist eine der ältesten Städte in Osteuropa." },
    { r: "ost", nr: 154, land: "Moldau", stadt: "Chișinău", stadtAuch: ["Chisinau", "Kischinau", "Chişinău"], landAuch: ["Moldawien", "Republik Moldau"], lage: "Klein zwischen Rumänien und der Ukraine.", merk: "Sprich «Kischinau». Klingt wie «Kissen-Au»: In Moldau legst du dich aufs Kissen in der Au." },
  ];
  const REGIONEN = [
    { id: "mitte", name: "Europa: die Mitte", icon: "🥨", warum: { frage: "Wo spricht man außer in Deutschland noch Deutsch?", text: "In Österreich, in der Schweiz und in Liechtenstein, alles Nachbarn in der Mitte Europas. Wer die Nachbarländer kennt, findet sich im Urlaub und in den Nachrichten sofort zurecht." } },
    { id: "west", name: "Europa: der Westen", icon: "🥐", warum: { frage: "Woher kommen Croissants, Pommes und Big Ben?", text: "Aus Frankreich, Belgien und London. Westeuropa liegt gleich hinter der Grenze im Westen, vom Schwarzwald aus bist du schnell in Frankreich." } },
    { id: "nord", name: "Europa: der Norden", icon: "❄️", warum: { frage: "Wo ist es im Sommer nachts fast hell?", text: "Im Norden Europas, in Norwegen, Schweden und Finnland. Dort geht die Sonne im Sommer kaum unter, im Winter dafür kaum auf." } },
    { id: "sued", name: "Europa: der Süden", icon: "🍕", warum: { frage: "Wo machen viele Familien im Sommer Urlaub am Meer?", text: "In Südeuropa am Mittelmeer: Spanien, Italien, Griechenland. Hier ist es warm, und hier stehen die Bauwerke der alten Römer und Griechen." } },
    { id: "suedost", name: "Europa: der Südosten", icon: "🏔️", warum: { frage: "Wo liegen zehn Länder ganz dicht beieinander?", text: "Auf dem Balkan im Südosten Europas. Viele Länder sind dort klein. Mit den Eselsbrücken behältst du sie trotzdem alle." } },
    { id: "ost", name: "Europa: der Osten", icon: "🌻", warum: { frage: "Welches Land ist das größte der Welt?", text: "Russland. Ein Teil gehört zu Europa, der viel größere Teil zu Asien. Daneben liegen Belarus, die Ukraine und Moldau." } },
  ];
  const euThemen = REGIONEN.map((R) => {
    const L = EU.filter((x) => x.r === R.id);
    const nrs = L.map((x) => x.nr);
    const st = L.map((x) => x.stadt);
    return {
      id: "eu-" + R.id, name: R.name, icon: R.icon, bonus: true, warum: R.warum,
      erklaerung: [
        { titel: R.name.replace("Europa: ", "Europa, ").replace(/^./, (c) => c), bild: K ? K.europa({ bunt: true, ausschnitt: nrs, namen: nrs, staedte: nrs, stadtNamen: true }) : "", text: [L.map((x) => x.land + ": " + x.stadt).join(". ") + "."] },
        { titel: "Eselsbrücken", text: L.map((x) => x.land + ", " + x.stadt + ": " + x.merk) },
        { titel: "Check", check: { frage: "Wie heißt die Hauptstadt von " + L[0].land + "?", antwort: L[0].stadt, falsch: [L[1].stadt, L[2].stadt], erklaerung: L[0].merk } },
      ],
      karten: [
        { typ: "welt", id: "eu-" + R.id + "-karte", karte: "europa", ausschnitt: nrs, titel: R.name, frage: "Wie heißt das markierte Land?", frageSchreiben: "Schreibe den Namen des markierten Landes.",
          gebiete: L.map((x) => ({ nr: x.nr, begriff: x.land, auch: x.landAuch || [], tipp: x.lage, merk: x.merk })) },
      ].concat(L.map((x, i) => ({
        typ: "frage", id: "eu-hs-" + x.nr, frage: "Wie heißt die Hauptstadt von " + x.land + "?", antwort: x.stadt, auch: x.stadtAuch || [],
        falsch: [1, 2, 3].map((d) => st[(i + d) % st.length]).filter((y) => y !== x.stadt), schreiben: true, merk: x.merk, tipp: x.lage,
        karte: { karte: "europa", ausschnitt: nrs, markiert: x.nr, staedte: [x.nr] },
      }))),
    };
  });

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
    ].concat(euThemen),
  });
})(typeof window !== "undefined" ? window : globalThis);
