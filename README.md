# Lernnest

Lern-App fürs iPad für die Vorbereitung auf Klassenarbeiten in Biologie, Englisch und Mathe, gestaltet für junge Teenager (dunkles Design, Level und Ränge, Spielhalle). Jeden Tag eine Mission von rund 15 Minuten: drei kurze Etappen mit einer Bewegungspause dazwischen. Wer genau arbeitet, verdient Tokens für zwei kleine Spiele. Mit Münzen pflegt das Kind seinen Hund. Keine Strafen, Sterne und XP gehen nie verloren.

Die App ist eine Web-App ohne Build-Schritt (reines JavaScript im Ordner `public/`), läuft offline und wird über GitHub Pages veröffentlicht.

## Aufs iPad

1. Die Adresse der App in **Safari** öffnen (steht nach der ersten Veröffentlichung unter Settings → Pages).
2. Teilen → **Zum Home-Bildschirm**.
3. Ab jetzt die App immer über das Symbol auf dem Home-Bildschirm öffnen. Dann läuft sie im Vollbild, auch ohne Internet, und Safari löscht den Spielstand nicht.

Oben rechts steht die Versionsnummer. So sieht man nach einem Update, ob die neue Version angekommen ist.

## Was die App kann

- **Tagesmission**: drei Etappen à 6 Aufgaben (Aufwärmen, Neues entdecken, Festigen), dazwischen 30 Sekunden Bewegung. Bei mehreren Fächern ist es eine gemeinsame Mission: Das Fach mit der nächsten Arbeit bekommt «Neues» und «Festigen», ein anderes Fach wird zum Aufwärmen wiederholt (welches, wechselt täglich). In den zwei Tagen vor einer Arbeit gehört die ganze Mission diesem Fach. Haben beide Fächer keinen Termin (oder denselben), wechselt der Schwerpunkt jeden Tag. Wer mittendrin aufhört, macht später mit der nächsten Etappe weiter. Danach gibt es Bonus-Runden ohne Limit.
- **Plan bis zur Arbeit**: Mit dem Datum der Arbeit verteilt die App die Themen auf die Tage. Zwei Tage vorher eine Probe-Arbeit, am Tag davor nur Wiederholen, am Tag selbst eine kurze Mutmacher-Runde.
- **Aufgabenarten**: Auswahl, Stimmt/Stimmt nicht, mehrere antippen, Reihenfolge, Zuordnen, Lückentext mit Wortkasten, Begriff schreiben, Zahl eingeben, Bild beschriften und Stelle im Bild antippen.
- **Hilfe in Stufen**: auf Wunsch ein Tipp; nach dem ersten Fehler ein Tipp, Richtiges bleibt stehen; nach dem zweiten Fehler die Lösung mit Erklärung und Merkhilfe. Die Aufgabe kommt in derselben Etappe noch einmal.
- **Verteiltes Wiederholen** (seit Version 23): Jeder Lernteil hat eine Box von 0 bis 5 und kommt nach 1, 2, 4, 9 und 21 Tagen wieder, je sicherer, desto später. An einem Tag geht es höchstens bis Box 2, danach nur an einem anderen Tag weiter. Das Aufwärmen nimmt zuerst, was am längsten überfällig ist, und ein Fach, in dem etwas fällig ist. «Festigen» übt das Neue von heute noch einmal in schwererer Form.
- **Erst zeigen, dann fragen**: Neue Vokabeln, Begriffe, Bilder und Merkbilder stehen vor der ersten Frage unter «Neu für dich» (nur in Themen ohne eigene Erklärung).
- **Verwechslungen erklären**: Nach einer falschen Wahl steht da, was das Gewählte bedeutet («Du hast «Asien» angetippt»). Kommt automatisch aus den Inhalten (`verwechslung` in `logic.js`).
- **Ehrlich sein lohnt sich**: «Das war geraten» nach einer richtigen Auswahl zeigt die Erklärung, der Lernteil kommt am nächsten Tag wieder, Münzen bleiben. Ein Tipp zählt nicht als Fehler und landet nicht in der Fehlerkiste.
- **Rückblick** nach der Runde: was besser wurde, was bald wiederkommt, und nach der Mission eine Warum-Frage zum Weitererklären.
- **Fehlerkiste**: Falsches kommt wieder, bis es zweimal hintereinander richtig war.
- **Rechtschreibung im Sachfach**: Geschriebene Begriffe müssen erkennbar sein («Bluete», «Amfibien» zählen), die richtige Schreibweise wird freundlich gezeigt. Ein anderer Fachbegriff gilt nie als richtig. Für Rechtschreib-Aufgaben gibt es einen strengen Modus.
- **Warum?** Jedes Thema beginnt mit einer Frage aus dem Alltag des Kindes (zum Beispiel zum eigenen Hund) und erklärt, wozu man das wissen will. Nach Aufgaben erscheint ab und zu ein kurzer «Darum ist das wichtig»-Satz, und der Hund erzählt auf der Startseite einen «Fun Fact».
- **Challenges**: echte Aufträge zum Beobachten, Bauen (zum Beispiel mit Ofenknete) und Bewegen. Wer einen geschafft hat, tippt «Geschafft!» und bekommt Münzen und XP.
- **Lernkarten** zum Nachlesen, mit Vorlesen.
- **Probe-Arbeit** wie eine echte Arbeit: keine Rückmeldung zwischendurch, Überspringen möglich, am Ende Ergebnis je Thema.
- **Belohnung nach Leistung**: Seit Version 17 gibt es deutlich mehr Münzen: 2 für jede Aufgabe auf Anhieb, 1 nach einem Fehler, alle 5 in Folge 3 extra. XP: 10 auf Anhieb, 3 nach einem Fehler. Eine Etappe bringt 5 Münzen ab der Hälfte richtig und 10 XP ab 80 %, die Mission 10 Münzen. Wiederholte Aufgaben zählen nicht als «auf Anhieb».
- **Level und Ränge**: Level 2 ab 100 XP, jedes weitere Level braucht 100 XP mehr. Ränge Rookie, Explorer (3), Pro (6), Expert (10), Legend (15). Mit dem Level werden App-Designs frei (Nacht, Hell, Ozean ab 3, Sunset ab 5, Galaxy ab 8).
- **Spielhalle**: Ein Token ist eine Spielrunde. Tokens gibt es für jede Etappe mit mindestens 80 % auf Anhieb (5 von 6), für die geschaffte Mission und für eine Probe-Arbeit ab 80 %. Drei Spiele: «Turbo Kart» (Rennen in 3D-Sicht über drei Runden gegen Katze, Fuchs und Hase; Gas gibt das Kart von selbst, gelenkt wird mit links und rechts, Fragezeichen-Kisten geben Turbo oder eine Matschpfütze, Knochen machen schneller, auf dem Gras wird man langsam; jeder Sieg macht die anderen 2,5 % schneller, bis zum achten Sieg), «Sky Jump» (der Hund springt von Wolke zu Wolke nach oben bis ins All, gelenkt mit links und rechts, wandernde Wolken, Bröckel-Wolken und Federn, drei Minuten) und «Run» (der eigene Hund springt über Hindernisse und Gruben, sammelt Knochen). Höchstens 5 Runden am Tag, einstellbar. Das frühere Spiel «Blöcke» ist ab Version 6 weg, sein Rekord bleibt im Spielstand.
- **Mathe: Figuren** (Klasse 5, seit Version 17): parallele und senkrechte Geraden, Koordinatensystem, Achsensymmetrie, Punktsymmetrie, besondere Vierecke, Kreise. Alle Figuren und Zahlen erzeugt die App jedes Mal neu (`public/figuren.js`).
  - **Zeichnen im Gitter**: Punkte antippen, Geraden, Spiegelbilder, Symmetrieachsen und Kreise entstehen live. Richtiges bleibt stehen, Falsches bekommt einen passenden Hinweis (zum Beispiel x und y vertauscht).
  - **Zeichnen auf Papier**: Aufgaben wie in der Arbeit mit Geodreieck und Zirkel. Meist prüft die App eine Koordinate, die nur bei genauer Zeichnung stimmt. Sonst zeigt sie ein Lösungsbild und eine Prüfliste; auch eine ehrliche «kleine Abweichung» bringt Münzen. Ohne Heft gibt es eine andere Aufgabe.
- **Klausur-Camp** (`public/camp.js`, für Fächer mit `camp: true`, erscheint drei Wochen vor der Arbeit): je Thema eine Station mit Erklärung, Training und Prüfungs-Check (ab 60 % geschafft, ab 80 % Gold). Nach allen Stationen öffnet sich eine Schatztruhe mit Münzen, Tokens und Doktorhut. Dazu eine Probe-Klassenarbeit mit Punkten und Teilpunkten, Pause jederzeit, am Ende eine Korrektur Aufgabe für Aufgabe. Eine Ampel zeigt dem Kind und den Eltern je Fähigkeit, was sitzt und was fehlt. In den letzten beiden Tagen besteht die Tagesmission aus drei Trainings. Bis zur Arbeit zählen Münzen und XP in diesem Fach doppelt.
- **Zwei Arbeiten in einer Woche** (Version 24): Erdkunde am 12.1.2027 und Bio am 14.1.2027, je mit eigenem Camp (`public/inhalte-erdkunde-arbeit.js`, `public/inhalte-bio-arbeit.js`). Liegen zwei Arbeiten höchstens sieben Tage auseinander, enthält jede Tagesmission beide Fächer. In den zwei Tagen vor der ersten Arbeit nur dieses Fach, am Tag selbst nach dem Mutmacher schon das nächste (`etappenZwei` in `logic.js`).
- **Erklär-Aufgaben** wie in der Arbeit («Beschreibe», «Erkläre», «Vergleiche»): Das Kind schreibt auf Papier, sieht dann eine Musterantwort und hakt ab, was bei ihm steht. In der Prüfung gibt es dafür Teilpunkte.
- **Neue Aufgabenarten für Erdkunde** (`public/orientierung.js`): Punkte im Gradnetz ablesen, finden und aufschreiben, Himmelsrichtungen, Lageskizze, Buchstaben-Labyrinth, Wegskizze auf Papier, Maßstab. Alle Zahlen und Bilder entstehen jedes Mal neu.
- **Schriftlich dividieren** ist seit Version 17 nicht mehr in der App. Die Inhalte liegen in `archiv/inhalte-dividieren.js`, die Rechen-Werkstatt steckt noch im Code und wird weiter getestet. Zurückholen: Datei nach `public/` kopieren, in `index.html` und `sw.js` eintragen.
- **Erdkunde** (Klasse 5, Bildungsplan 3.1.1.1 Grundlagen der Orientierung): die sieben Kontinente, Ozeane und Polarmeere, Äquator, Halbkugeln, Pole und Himmelsrichtungen. Auf einer echten Weltkarte tippt das Kind Kontinente und Meere an oder benennt das markierte Gebiet. Eselsbrücken zum Lachen («Alle Affen Niesen Sehr Ansteckend. Ekelhaft! Ahhh-tschi!» für die Größe der Kontinente, «Papa Angelt In Socken. Nachts!» für die Meere).
- **Zusatzaufgabe Europa** (Erdkunde, sechs Bonus-Themen nach Regionen): alle 46 Länder Europas mit Hauptstädten auf einer eigenen Europakarte (`public/europakarte.js`, gebaut mit `node tools/baue-europakarte.mjs`). Land antippen oder benennen, Hauptstadt wählen oder schreiben, zu jedem Paar eine Eselsbrücke (Bern und der Bär, Berlin und der Berliner). Wer eine Zusatz-Runde mit mindestens der Hälfte auf Anhieb schafft, bekommt sofort ein **Freispiel**: Es braucht keinen Token und zählt nicht fürs Tageslimit (nur wenn die Spielhalle eingeschaltet ist).
- **Das Tier**: Hund (Labrador in Foxred), Katze, Hase, Fuchs, Panda oder Hamster, eigene Zeichnungen. Es wächst mit den Punkten (Baby oder Welpe, Klein, Groß, Held). Bezahlt wird mit goldenen Münzen. Der Hund bekommt nur Hundefutter (Wasser, Futter, Leckerli, Hundekeks, Kauknochen, Kaustange).
  - **Laden für den Hund**: 18 Outfit-Teile (von Halsband für 20 bis Goldmedaille für 300 Münzen) und 20 Sachen fürs Zimmer (von Ball für 25 bis Pokal für 500). An jeder Körperstelle trägt der Hund ein Teil, ein neues ersetzt das alte. Manche Sachen gibt es erst nach Leistung: Krone ab Level 8, Goldmedaille nach einer Probe-Arbeit mit 100 %, Pokal nach 20 Missionen, Fotowand mit drei Hundefreunden.
  - **Hundefreunde**: zwölf Hunde verschiedener Rassen (Dackel bis Berner Sennenhund), einzuladen für 80 bis 520 Münzen, die meisten erst nach einer Leistung (Level, Missionen, richtige Aufgaben, Tage in Folge, Probe-Arbeit, Challenges). Ein Freund kommt zu Besuch und ist im Zimmer zu sehen. Schafft das Kind die Mission, während er da ist, wächst die Freundschaft um ein Herz (einmal am Tag). Bei fünf Herzen sind sie beste Freunde und es gibt 40 Münzen. Im **Hundefreundebuch** steht zu jedem Freund ein Steckbrief mit Lieblingsspiel, Lieblingsleckerli, Trick, Motto und einem geprüften Fakt zur Rasse. Noch nicht eingeladene Freunde sind als Schatten zu sehen.

## Ältere iPads

Die App läuft auch auf älteren iPads (iOS 12). Deshalb: keine Emoji, die erst später kamen (die Münze ist gezeichnet), kein CSS «inset», Tippflächen immer als echter Knopf oder mit «cursor: pointer» (sonst kommt dort kein Klick an, das prüft `ohneIosKlick` in den Browser-Tests), Abstände mit Rändern, wo Safari «gap» in Flexbox nicht kennt, und der lange Druck nutzt Touch-Ereignisse. `tools/test-version.mjs` prüft Emoji und «inset».

## Für Kinder mit Konzentrationsschwierigkeiten

Kurze Etappen mit sichtbarem Fortschritt, ein klarer nächster Schritt auf der Startseite, Bewegungspause, sofortige freundliche Rückmeldung, Tipps statt Strafen. In der Eltern-Übersicht lassen sich Etappenlänge, Pause, Töne, Vorlesen und ein ruhiger Modus ohne Animationen einstellen.

## Eltern-Übersicht

Auf der Startseite unten «Für Eltern: gedrückt halten» etwa zwei Sekunden lang drücken, bis der Knopf ganz gefüllt ist. Wer nur kurz tippt, bekommt eine Rechenaufgabe für Erwachsene als zweiten Weg (zum Beispiel, falls der lange Druck auf einem Gerät nicht klappt).

- **Fortschritt**: Bereitschaft je Thema (100 % erst nach mindestens drei verschiedenen Tagen), drei Fragen fürs Abendessen aus den Themen der letzten Woche, was noch wackelt, Übungszeit der letzten 7 Tage, Probe-Ergebnisse
- **Plan**: Titel und Datum der nächsten Arbeit, Tagesplan bis dahin
- **Einstellungen**: Aufgaben pro Etappe, Bewegungspause, Töne, ruhiger Modus, Vorlesen, Namen (auch der Name des Hundes zu Hause für die Warum-Texte), Guthaben (Münzen und Tokens von Hand eintragen)
- **Sicherung**: Sicherungsdatei speichern und laden, Zurücksetzen

## Spielstand

Der Spielstand liegt nur auf dem Gerät. Er wird mehrfach gesichert: Hauptspeicher, zweite Kopie und ein Spiegel in IndexedDB. Fehlt einer, springt der nächste ein. Dazu kommt die Sicherungsdatei (Eltern-Übersicht oder Versionsnummer antippen), die man in «Dateien» oder iCloud ablegt. Ältere iPads können oft keine Dateien speichern: Dann «Als Text kopieren» und den Text in einer Notiz aufheben; «Aus Text laden» holt alles zurück. Die Versionsanzeige wird orange, wenn die letzte Sicherungsdatei älter als 7 Tage ist.

## Inhalte schreiben

Jedes Fach ist eine Datei `public/inhalte-<fach>.js`, zum Beispiel `public/inhalte-bio.js` (Biologie Klasse 5, Knochen, Hund und Katze) und `public/inhalte-englisch.js` (Vokabeln). Sie wird in `public/index.html` vor `begleiter.js` eingebunden und in `public/sw.js` in `FILES` eingetragen. Gibt es mehrere Fächer, erscheinen oben Reiter.

```js
(function (root) {
  const F = root.LN_FAECHER || (root.LN_FAECHER = []);
  F.push({
    id: "bio", name: "Biologie", kurz: "Bio", icon: "🌱",
    arbeit: { titel: "Bio-Arbeit: Wirbeltiere", datum: "2026-11-26" },
    themen: [{
      id: "skelett", name: "Das Skelett", icon: "🦴",
      warum: { frage: "Warum fällt {hund} nicht in sich zusammen?", text: "Weil im Körper ein Gerüst aus Knochen steckt …" },
      fakten: ["Fast alle Säugetiere haben 7 Halswirbel."],
      karten: [ /* Karten */ ],
    }],
  });
})(typeof window !== "undefined" ? window : globalThis);
```

Kartentypen (jede Karte braucht eine eindeutige `id`; `tipp`, `erklaerung`, `merk` und `warum` sind freiwillig, aber hilfreich):

| Typ | Felder | Daraus wird |
|---|---|---|
| `begriff` | `begriff`, `bedeutung`, `auch` (weitere richtige Wörter), `streng` | Begriff wählen, Bedeutung wählen, Begriff schreiben |
| `frage` | `frage`, `antwort`, `falsch` (mind. 2), `schreiben: true` | Auswahl, auf Wunsch auch Schreiben |
| `zahl` | `frage`, `antwort`, `einheit`, `toleranz` | Zahl eingeben |
| `wahr` | `satz`, `wahr`, `korrektur` (bei falschen Sätzen) | Stimmt / Stimmt nicht |
| `paare` | `titel`, `paare: [[links, rechts], …]`, `frageWahl` | Zuordnen; wiederholt sich rechts, auch «Wohin gehört das?» |
| `gruppen` | `gruppen: { Name: [Einträge] }`, `frageWahl`, `frageAntippen` | Gruppe wählen, alle Passenden antippen |
| `reihe` | `titel`, `schritte` (in richtiger Reihenfolge) | Reihenfolge |
| `luecke` | `text` mit `{Lücken}`, `extra` (falsche Wörter für den Wortkasten) | Lückentext |
| `bild` | `titel`, `viewBox`, `svg`, `marken: [{ nr, x, y, begriff }]` | Nummer benennen, Stelle antippen, Begriff schreiben |
| `welt` | `titel`, `frage`, `frageSchreiben`, `gebiete: [{ nr, begriff, auch, tipp, merk }]` (Nummern aus der Weltkarte: Kontinente 1 bis 7, Meere 11 bis 15) | Markiertes Gebiet benennen, Gebiet auf der Weltkarte antippen, Namen schreiben |
| `vokabel` | `en`, `de`, `auchEn` (weitere richtige Schreibweisen), `satz` mit einer `{Lücke}`, `satzFalsch` | Englisch → Deutsch wählen, Deutsch → Englisch wählen, Englisch schreiben (streng), Lückensatz |
| `punkt`, `punkte`, `achsenlaenge` | `titel` | Koordinaten lesen und eintragen, vier Punkte zu einer Figur, Größe des Koordinatensystems |
| `lot` | `titel`, `lage` (`senkrecht`, `parallel`, `gemischt`), `schraeg` | Gerade durch P im Gitter zeichnen |
| `folge` | `titel` | «g ∥ h und h ⊥ k»: Wie liegen g und k? |
| `spiegeln`, `spiegelfehler` | `titel`, `art` (`achse`, `punkt`), `richtung` (`achsen`, `diagonal`, `alle`), `ecken`, `beruehrt` | Punkt und Figur spiegeln, Fehler im Spiegelbild finden |
| `achsen`, `symart`, `zentrum` | `titel` | Symmetrieachsen erkennen, zählen, einzeichnen; Art der Symmetrie; Symmetriezentrum |
| `viereck`, `ergaenze` | `titel`, `arten` | Vierecke benennen (genauester Name, alle Namen), vierte Ecke setzen |
| `kreisname`, `kreislage`, `kreiszeichnen`, `kreisrechnen` | `titel` | Teile des Kreises, Lage eines Punkts, Kreis zeichnen, Radius und Durchmesser |
| `papier` | `titel`, `form` (`weit`, `linien`, `schnitt`, `achse`, `punkt`, `viereck`, `figur`, `diagonalen`, `kreis`, `zweikreise`, `schatz`) | Zeichenaufgabe für Heft, Geodreieck und Zirkel |
| `grad`, `richtung`, `lagekarte`, `labyrinth`, `skizze`, `massstab` | `titel` | Gradnetz, Himmelsrichtungen, Lage auf einer Skizze, Labyrinth, Wegskizze für Papier, Maßstab |
| `erklaere` | `titel`, `frage`, `punkte` (3 bis 6 Punkte zum Abhaken), `muster` (Musterantwort), `hilfe` | Antwort auf Papier schreiben und selbst vergleichen |
| `auftrag` | `titel`, `text`, `art` (`basteln`, `forschen`, `bewegen`) | Mitmach-Auftrag unter «Forschen & Basteln», keine Quizfrage |
| `teilen` | `titel`, `stellen`, `divisor` ([von, bis]), `rest`, `null` (true: muss, false: darf nicht), `anfang` (`gross`, `klein`), `boss` | Schriftliche Division: Werkstatt, Profi, nur Ergebnis |
| `detektiv` | `titel`, `stellen`, `divisor`, `fehler` (`null`, `minus`, `mal`) | Fehler in einer fertigen Rechnung finden |
| `ueberschlag` | `titel`, `stellen`, `divisor` | Größe des Ergebnisses wählen, «Kann das stimmen?» |
| `umkehr` | `titel`, `stellen` (des Ergebnisses), `divisor`, `rest` | «☐ : 7 = 86»: fehlende Zahl |
| `kopf` | `titel`, `form` (`einmaleins`, `nullen`, `zehner`) | Kopfrechnen |
| `passt` | `titel`, `divisor` | «Wie oft passt 23 in 98?» |
| `linie` | `titel`, `zaehlen` | Strecke, Strahl oder Gerade erkennen; Linienarten in einem Bild zählen |
| `lage` | `titel`, `lagen` (`senkrecht`, `parallel`, `schraeg`), `richtungen` (`achsen`, `diagonal`, `schraeg`) | Senkrecht, parallel oder weder noch |
| `welche` | `titel`, `frage` (`senkrecht`, `parallel`, `gemischt`) | Die passende Gerade unter mehreren finden |
| `abstand` | `titel`, `art` (`parallel` für Abstand zweier Parallelen) | Kürzesten Weg wählen, Abstand in cm ablesen (ein Kästchen 0,5 cm) |
| `sach` | `titel`, `text` mit `{a}` und `{b}`, `frage`, `antwort` (`q` Ergebnis, `r` Rest, `auf` eins mehr für den Rest), `a`, `b` ([von, bis]), `rest`, `einheit` | Sachaufgabe mit neuen Zahlen |

Ein Thema kann `erklaerung` haben: eine Liste von Folien mit `titel`, `text` (Absätze), `bild` (SVG, 640 breit), `rechnung` (`{ a, b, bis }`, `bis` ist die Anzahl gezeigter Schritte oder `"alles"`, `leiter: true` zeigt die Einmaleins-Leiter) und am Ende `check` (`frage`, `antwort`, `falsch`, `erklaerung`). Die Erklärung erscheint unter «So geht's», in den Lernkarten und am Anfang einer Etappe mit neuem Stoff.

Für das Klausur-Camp braucht ein Fach `camp: true`, dazu `packliste` und `tipps`. Jedes Thema hat `kann: [{ id, text }]` (Fähigkeiten für die Ampel), jede Karte `kann: "<id>"`, und `pruefung: [{ k: Karte, m: Modus, p: Punkte, a: true }]` ist der Bauplan für den Prüfungs-Check (mit `a: true` auch für die Probe-Klassenarbeit).

Ein Thema mit `bonus: true` (zum Beispiel «Hunde-Englisch») gibt es beim freien Üben und in den Lernkarten, es zählt aber nicht für den Plan bis zur Arbeit und nicht für die Probe.

Englische Vokabeln werden streng geprüft: Groß- und Kleinschreibung zählt, «to», «a», «an», «the» am Anfang dürfen fehlen. Beim Lückensatz stammen die falschen Wörter aus der anderen Wortart (Nomen gegen Verben, erkannt an «to»), damit nur eine Lösung passt; mit `satzFalsch` lassen sie sich selbst festlegen. Englische Wörter werden mit englischer Stimme vorgelesen.

`{hund}` in Texten wird durch den Namen des Hundes zu Hause ersetzt (sonst «dein Hund»), `{hund3}` nach «von», «bei», «mit» (sonst «deinem Hund»). In Lösungen und Lücken sind Platzhalter nicht erlaubt. Für den Hund keine Fürwörter (er, sie) verwenden, damit jeder Satz mit und ohne Namen stimmt.

Bei Bildern müssen die Marken mindestens 40 Bildeinheiten auseinanderliegen (der Test prüft das).

Die Weltkarte für Erdkunde steht in `public/weltkarte.js` und wird mit `node tools/baue-weltkarte.mjs` erzeugt (Natural Earth 1:110 Mio., gemeinfrei; Kontinent je Land nach dem Paket world-countries). `public/karte.js` zeichnet daraus die Karte für Aufgaben (Gebiet markiert oder antippbar) und für Erklärungen (`LN_KARTE.svg({ bunt: true, beschriftung: [1, 2], aequator: true })`). Die Meeresgrenzen sind vereinfacht; das Mittelmeer zählt beim Antippen zu keinem Ozean.

## Entwickeln und testen

```
npm ci                                  # einmal: Playwright installieren
npx playwright install chromium         # einmal: Browser für die Tests
npm test                                # Logik, Inhalte, Version (schnell)
node tools/test-logic.mjs               # jede Aufgabe aus jedem Startwert unabhängig nachgerechnet (Divisionen von Hand)
node tools/test-spiele.mjs              # Spielregeln; ein Autopilot zeigt, dass jede Strecke in Sky Jump und Run schaffbar ist
node tools/e2e.mjs [ordner]             # spielt die App wie ein Kind durch, optional mit Screenshots
node tools/e2e-lernen.mjs [ordner]      # Neues zeigen, Verwechslungen, «War geraten», Tipp, Festigen, Rückblick
node tools/e2e-camp.mjs [ordner]        # Klausur-Camp: Stationen, Zeichnen, Probe-Klassenarbeit, Schatztruhe
node tools/e2e-zwei-arbeiten.mjs [ordner] # beide Camps, neue Aufgabenarten, Mission für jeden Tag bis zur zweiten Arbeit
node tools/e2e-speicher.mjs             # Spielstand: Neuladen, Kopie, IndexedDB, kaputter und alter Stand
node tools/e2e-geraete.mjs [ordner]     # iPad hochkant, quer, Handy: Überlauf, Tippflächen, Schriftgröße
node tools/test-offline.mjs             # startet ohne Internet
node tools/test-update.mjs [ref]        # Update über die Vorgängerversion (Standard HEAD~1): Spielstand bleibt
node tools/monkey.mjs 300 1             # zufälliges Durchklicken (Schritte, Startwert)
node tools/make-icons.mjs [tierart]     # App-Icons neu zeichnen
```

Mit einem vorhandenen Chrome statt des Playwright-Browsers: `CHROME_PATH=/pfad/zu/chrome node tools/e2e.mjs`.

## Veröffentlichen

Bei jedem Pull Request laufen alle Tests in GitHub Actions. Nach dem Merge in `main` wird `public/` über GitHub Pages veröffentlicht. Dafür einmal in den Repository-Einstellungen unter **Pages** als Quelle **GitHub Actions** wählen.

Bei jeder Änderung an `public/` die Versionsnummer in `public/version.js` und den Cache-Namen in `public/sw.js` gemeinsam erhöhen. Der genaue Ablauf steht im Skill `.claude/skills/lernnest-release`.

## Englisch-App für Erwachsene

Unter `public/englisch/` liegt eine eigenständige Lern-App für Business-Englisch in Meetings und Coachings (B1 zu B2), erreichbar unter `/englisch/`. Sie hat einen eigenen Offline-Speicher und einen eigenen Spielstand und berührt Lernnest nicht. Änderungen dort brauchen keine neue Lernnest-Version.

## Datenschutz und Urheberrecht

Das Repository und die Seite sind öffentlich. Deshalb kommen **keine Namen, Noten, Fotos von Arbeiten oder Lernzetteln** hinein. Der Name des Kindes und des Tiers werden nur auf dem Gerät gespeichert. Fotos und Material zum Auswerten liegen lokal im Ordner `privat/`, der nicht hochgeladen wird.

Aufgaben werden selbst geschrieben, angelehnt an die Themen. Material der Lehrkraft nur mit ihrer Erlaubnis, Aufgaben aus Schulbüchern und Übungsheften nicht abtippen.

## Herkunft

Die Idee stammt von der Lern-App eines befreundeten Vaters für seine Kinder. Lernnest ist neu geschrieben und mit Claude Code gebaut.

## Tiefsee-Abenteuer (Tauchspiel)

`public/tauchen.js` ist eigenständig (keine anderen Dateien nötig), damit es auch in anderen Apps läuft, zum Beispiel in der Puppenstube. Einbauen: `tauchen.js` kopieren, in `index.html` und `sw.js` eintragen, im Spiel-Bildschirm ein `<canvas class="spielfeld">` in einen Kasten setzen und `LN_TAUCHEN.starte(kasten, { seed, figur: "hund" oder "taucherin", farben, entdeckt, onEntdeckt, onEnde })` aufrufen. Gespeichert werden Rekord, Runden und die entdeckten Tiere (`spiele.tauchen.entdeckt`), das Meeres-Album zeigt sie mit einem Fakt.
