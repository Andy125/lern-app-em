// 100er-Liste: jede Zahl von 1 bis 100 hat ein festes Bild (eigene Liste der Familie).
// Erzeugt aus der Liste; die Aufgaben fragen Zahl → Bild (Auswahl oder Schreiben) und Bild → Zahl.
(function (root) {
  const F = root.LN_FAECHER || (root.LN_FAECHER = []);
  F.push({
 "id": "merkliste",
 "name": "100er-Liste",
 "kurz": "100er",
 "icon": "🌳",
 "arbeit": {
  "titel": "Die 100er-Liste",
  "datum": null
 },
 "themen": [
  {
   "id": "ml-baum",
   "name": "Baumliste 1–20",
   "icon": "🌳",
   "warum": {
    "frage": "Wie merkst du dir eine lange Zahl, ohne sie hundertmal aufzusagen?",
    "text": "Zahlen sind für das Gehirn schwer zu greifen, Bilder bleiben viel besser hängen. Deshalb bekommt jede Zahl von 1 bis 100 ein festes Bild. Aus einer Telefonnummer oder einer Jahreszahl wird so eine kleine Geschichte, die du dir vorstellen kannst."
   },
   "karten": [
    {
     "typ": "frage",
     "id": "ml-1-bild",
     "frage": "Welches Bild gehört zur 1?",
     "antwort": "Baum",
     "falsch": [
      "Lichtschalter",
      "Hocker",
      "Auto"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-1-zahl",
     "frage": "Welche Zahl hat das Bild «Baum»?",
     "antwort": 1,
     "tipp": "Es ist eine Zahl von 1 bis 20, im Bereich «Baumliste»."
    },
    {
     "typ": "frage",
     "id": "ml-2-bild",
     "frage": "Welches Bild gehört zur 2?",
     "antwort": "Lichtschalter",
     "falsch": [
      "Hocker",
      "Auto",
      "Hand"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-2-zahl",
     "frage": "Welche Zahl hat das Bild «Lichtschalter»?",
     "antwort": 2,
     "tipp": "Es ist eine Zahl von 1 bis 20, im Bereich «Baumliste»."
    },
    {
     "typ": "frage",
     "id": "ml-3-bild",
     "frage": "Welches Bild gehört zur 3?",
     "antwort": "Hocker",
     "falsch": [
      "Auto",
      "Hand",
      "Würfel"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-3-zahl",
     "frage": "Welche Zahl hat das Bild «Hocker»?",
     "antwort": 3,
     "tipp": "Es ist eine Zahl von 1 bis 20, im Bereich «Baumliste»."
    },
    {
     "typ": "frage",
     "id": "ml-4-bild",
     "frage": "Welches Bild gehört zur 4?",
     "antwort": "Auto",
     "falsch": [
      "Hand",
      "Würfel",
      "Zwerg"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-4-zahl",
     "frage": "Welche Zahl hat das Bild «Auto»?",
     "antwort": 4,
     "tipp": "Es ist eine Zahl von 1 bis 20, im Bereich «Baumliste»."
    },
    {
     "typ": "frage",
     "id": "ml-5-bild",
     "frage": "Welches Bild gehört zur 5?",
     "antwort": "Hand",
     "falsch": [
      "Würfel",
      "Zwerg",
      "Achterbahn"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-5-zahl",
     "frage": "Welche Zahl hat das Bild «Hand»?",
     "antwort": 5,
     "tipp": "Es ist eine Zahl von 1 bis 20, im Bereich «Baumliste»."
    },
    {
     "typ": "frage",
     "id": "ml-6-bild",
     "frage": "Welches Bild gehört zur 6?",
     "antwort": "Würfel",
     "falsch": [
      "Zwerg",
      "Achterbahn",
      "Katze"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-6-zahl",
     "frage": "Welche Zahl hat das Bild «Würfel»?",
     "antwort": 6,
     "tipp": "Es ist eine Zahl von 1 bis 20, im Bereich «Baumliste»."
    },
    {
     "typ": "frage",
     "id": "ml-7-bild",
     "frage": "Welches Bild gehört zur 7?",
     "antwort": "Zwerg",
     "falsch": [
      "Achterbahn",
      "Katze",
      "Bibel"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-7-zahl",
     "frage": "Welche Zahl hat das Bild «Zwerg»?",
     "antwort": 7,
     "tipp": "Es ist eine Zahl von 1 bis 20, im Bereich «Baumliste»."
    },
    {
     "typ": "frage",
     "id": "ml-8-bild",
     "frage": "Welches Bild gehört zur 8?",
     "antwort": "Achterbahn",
     "falsch": [
      "Katze",
      "Bibel",
      "Fußball"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-8-zahl",
     "frage": "Welche Zahl hat das Bild «Achterbahn»?",
     "antwort": 8,
     "tipp": "Es ist eine Zahl von 1 bis 20, im Bereich «Baumliste»."
    },
    {
     "typ": "frage",
     "id": "ml-9-bild",
     "frage": "Welches Bild gehört zur 9?",
     "antwort": "Katze",
     "falsch": [
      "Bibel",
      "Fußball",
      "Geist"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-9-zahl",
     "frage": "Welche Zahl hat das Bild «Katze»?",
     "antwort": 9,
     "tipp": "Es ist eine Zahl von 1 bis 20, im Bereich «Baumliste»."
    },
    {
     "typ": "frage",
     "id": "ml-10-bild",
     "frage": "Welches Bild gehört zur 10?",
     "antwort": "Bibel",
     "falsch": [
      "Fußball",
      "Geist",
      "Fahrstuhl"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-10-zahl",
     "frage": "Welche Zahl hat das Bild «Bibel»?",
     "antwort": 10,
     "tipp": "Es ist eine Zahl von 1 bis 20, im Bereich «Baumliste»."
    },
    {
     "typ": "frage",
     "id": "ml-11-bild",
     "frage": "Welches Bild gehört zur 11?",
     "antwort": "Fußball",
     "falsch": [
      "Geist",
      "Fahrstuhl",
      "Herz"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-11-zahl",
     "frage": "Welche Zahl hat das Bild «Fußball»?",
     "antwort": 11,
     "tipp": "Es ist eine Zahl von 1 bis 20, im Bereich «Baumliste»."
    },
    {
     "typ": "frage",
     "id": "ml-12-bild",
     "frage": "Welches Bild gehört zur 12?",
     "antwort": "Geist",
     "falsch": [
      "Fahrstuhl",
      "Herz",
      "Ritter"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-12-zahl",
     "frage": "Welche Zahl hat das Bild «Geist»?",
     "antwort": 12,
     "tipp": "Es ist eine Zahl von 1 bis 20, im Bereich «Baumliste»."
    },
    {
     "typ": "frage",
     "id": "ml-13-bild",
     "frage": "Welches Bild gehört zur 13?",
     "antwort": "Fahrstuhl",
     "falsch": [
      "Herz",
      "Ritter",
      "Teenager"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-13-zahl",
     "frage": "Welche Zahl hat das Bild «Fahrstuhl»?",
     "antwort": 13,
     "tipp": "Es ist eine Zahl von 1 bis 20, im Bereich «Baumliste»."
    },
    {
     "typ": "frage",
     "id": "ml-14-bild",
     "frage": "Welches Bild gehört zur 14?",
     "antwort": "Herz",
     "falsch": [
      "Ritter",
      "Teenager",
      "Kartenspiel"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-14-zahl",
     "frage": "Welche Zahl hat das Bild «Herz»?",
     "antwort": 14,
     "tipp": "Es ist eine Zahl von 1 bis 20, im Bereich «Baumliste»."
    },
    {
     "typ": "frage",
     "id": "ml-15-bild",
     "frage": "Welches Bild gehört zur 15?",
     "antwort": "Ritter",
     "falsch": [
      "Teenager",
      "Kartenspiel",
      "Abendverkehr"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-15-zahl",
     "frage": "Welche Zahl hat das Bild «Ritter»?",
     "antwort": 15,
     "tipp": "Es ist eine Zahl von 1 bis 20, im Bereich «Baumliste»."
    },
    {
     "typ": "frage",
     "id": "ml-16-bild",
     "frage": "Welches Bild gehört zur 16?",
     "antwort": "Teenager",
     "falsch": [
      "Kartenspiel",
      "Abendverkehr",
      "Abendessen"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-16-zahl",
     "frage": "Welche Zahl hat das Bild «Teenager»?",
     "antwort": 16,
     "tipp": "Es ist eine Zahl von 1 bis 20, im Bereich «Baumliste»."
    },
    {
     "typ": "frage",
     "id": "ml-17-bild",
     "frage": "Welches Bild gehört zur 17?",
     "antwort": "Kartenspiel",
     "falsch": [
      "Abendverkehr",
      "Abendessen",
      "Tagesschau"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-17-zahl",
     "frage": "Welche Zahl hat das Bild «Kartenspiel»?",
     "antwort": 17,
     "tipp": "Es ist eine Zahl von 1 bis 20, im Bereich «Baumliste»."
    },
    {
     "typ": "frage",
     "id": "ml-18-bild",
     "frage": "Welches Bild gehört zur 18?",
     "antwort": "Abendverkehr",
     "falsch": [
      "Abendessen",
      "Tagesschau",
      "Baum"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-18-zahl",
     "frage": "Welche Zahl hat das Bild «Abendverkehr»?",
     "antwort": 18,
     "tipp": "Es ist eine Zahl von 1 bis 20, im Bereich «Baumliste»."
    },
    {
     "typ": "frage",
     "id": "ml-19-bild",
     "frage": "Welches Bild gehört zur 19?",
     "antwort": "Abendessen",
     "falsch": [
      "Tagesschau",
      "Baum",
      "Lichtschalter"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-19-zahl",
     "frage": "Welche Zahl hat das Bild «Abendessen»?",
     "antwort": 19,
     "tipp": "Es ist eine Zahl von 1 bis 20, im Bereich «Baumliste»."
    },
    {
     "typ": "frage",
     "id": "ml-20-bild",
     "frage": "Welches Bild gehört zur 20?",
     "antwort": "Tagesschau",
     "falsch": [
      "Baum",
      "Lichtschalter",
      "Hocker"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-20-zahl",
     "frage": "Welche Zahl hat das Bild «Tagesschau»?",
     "antwort": 20,
     "tipp": "Es ist eine Zahl von 1 bis 20, im Bereich «Baumliste»."
    },
    {
     "typ": "auftrag",
     "id": "ml-baum-knete",
     "art": "basteln",
     "titel": "Baumliste aus Knete",
     "text": "Forme drei Bilder aus dem Bereich 1 bis 20 aus Ofenknete oder Knete, zum Beispiel «Baum», «Lichtschalter» und «Hocker». Klebe kleine Zahlenfähnchen daran und stell sie in der richtigen Reihenfolge auf."
    },
    {
     "typ": "auftrag",
     "id": "ml-baum-gang",
     "art": "bewegen",
     "titel": "Rundgang 1 bis 20",
     "text": "Geh die Bilder 1 bis 20 der Reihe nach ab, in echt oder in Gedanken. Sag bei jedem Bild laut die Zahl dazu. Schaffst du es danach auch rückwärts von 20 bis 1?"
    }
   ],
   "fakten": [
    "Schon im alten Rom lernten Redner ihre Reden mit Orten auswendig: Jeder Teil der Rede bekam einen Platz in einem gedachten Haus.",
    "Diese Art zu lernen heißt Loci-Methode. «Loci» ist Latein und bedeutet «Orte».",
    "Bilder merkt sich das Gehirn meist leichter als Zahlen oder Wörter. Fachleute nennen das den Bildüberlegenheitseffekt.",
    "Bei Gedächtnis-Wettbewerben merken sich Teilnehmende mit Bild-Listen in wenigen Minuten Hunderte Ziffern."
   ]
  },
  {
   "id": "ml-schlafzimmer",
   "name": "Schlafzimmer 21–30",
   "icon": "🛏️",
   "warum": {
    "frage": "Was liegt in deinem Schlafzimmer, wenn du die Augen zumachst?",
    "text": "Die Bilder 21 bis 30 wohnen im Schlafzimmer. Stell dir beim Üben vor, wie du durch das Zimmer gehst und jedes Ding an seinem Platz siehst. Ein Ort, den du gut kennst, ist wie ein Regal für dein Gedächtnis."
   },
   "karten": [
    {
     "typ": "frage",
     "id": "ml-21-bild",
     "frage": "Welches Bild gehört zur 21?",
     "antwort": "Bett",
     "falsch": [
      "Bettdecke",
      "Kissen",
      "Nachttisch"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-21-zahl",
     "frage": "Welche Zahl hat das Bild «Bett»?",
     "antwort": 21,
     "tipp": "Es ist eine Zahl von 21 bis 30, im Bereich «Schlafzimmer»."
    },
    {
     "typ": "frage",
     "id": "ml-22-bild",
     "frage": "Welches Bild gehört zur 22?",
     "antwort": "Bettdecke",
     "falsch": [
      "Kissen",
      "Nachttisch",
      "Wecker"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-22-zahl",
     "frage": "Welche Zahl hat das Bild «Bettdecke»?",
     "antwort": 22,
     "tipp": "Es ist eine Zahl von 21 bis 30, im Bereich «Schlafzimmer»."
    },
    {
     "typ": "frage",
     "id": "ml-23-bild",
     "frage": "Welches Bild gehört zur 23?",
     "antwort": "Kissen",
     "falsch": [
      "Nachttisch",
      "Wecker",
      "Schublade"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-23-zahl",
     "frage": "Welche Zahl hat das Bild «Kissen»?",
     "antwort": 23,
     "tipp": "Es ist eine Zahl von 21 bis 30, im Bereich «Schlafzimmer»."
    },
    {
     "typ": "frage",
     "id": "ml-24-bild",
     "frage": "Welches Bild gehört zur 24?",
     "antwort": "Nachttisch",
     "falsch": [
      "Wecker",
      "Schublade",
      "Vorhang"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-24-zahl",
     "frage": "Welche Zahl hat das Bild «Nachttisch»?",
     "antwort": 24,
     "tipp": "Es ist eine Zahl von 21 bis 30, im Bereich «Schlafzimmer»."
    },
    {
     "typ": "frage",
     "id": "ml-25-bild",
     "frage": "Welches Bild gehört zur 25?",
     "antwort": "Wecker",
     "falsch": [
      "Schublade",
      "Vorhang",
      "Mond"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-25-zahl",
     "frage": "Welche Zahl hat das Bild «Wecker»?",
     "antwort": 25,
     "tipp": "Es ist eine Zahl von 21 bis 30, im Bereich «Schlafzimmer»."
    },
    {
     "typ": "frage",
     "id": "ml-26-bild",
     "frage": "Welches Bild gehört zur 26?",
     "antwort": "Schublade",
     "falsch": [
      "Vorhang",
      "Mond",
      "Sterne"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-26-zahl",
     "frage": "Welche Zahl hat das Bild «Schublade»?",
     "antwort": 26,
     "tipp": "Es ist eine Zahl von 21 bis 30, im Bereich «Schlafzimmer»."
    },
    {
     "typ": "frage",
     "id": "ml-27-bild",
     "frage": "Welches Bild gehört zur 27?",
     "antwort": "Vorhang",
     "falsch": [
      "Mond",
      "Sterne",
      "Kleiderschrank"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-27-zahl",
     "frage": "Welche Zahl hat das Bild «Vorhang»?",
     "antwort": 27,
     "tipp": "Es ist eine Zahl von 21 bis 30, im Bereich «Schlafzimmer»."
    },
    {
     "typ": "frage",
     "id": "ml-28-bild",
     "frage": "Welches Bild gehört zur 28?",
     "antwort": "Mond",
     "falsch": [
      "Sterne",
      "Kleiderschrank",
      "Bett"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-28-zahl",
     "frage": "Welche Zahl hat das Bild «Mond»?",
     "antwort": 28,
     "tipp": "Es ist eine Zahl von 21 bis 30, im Bereich «Schlafzimmer»."
    },
    {
     "typ": "frage",
     "id": "ml-29-bild",
     "frage": "Welches Bild gehört zur 29?",
     "antwort": "Sterne",
     "falsch": [
      "Kleiderschrank",
      "Bett",
      "Bettdecke"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-29-zahl",
     "frage": "Welche Zahl hat das Bild «Sterne»?",
     "antwort": 29,
     "tipp": "Es ist eine Zahl von 21 bis 30, im Bereich «Schlafzimmer»."
    },
    {
     "typ": "frage",
     "id": "ml-30-bild",
     "frage": "Welches Bild gehört zur 30?",
     "antwort": "Kleiderschrank",
     "falsch": [
      "Bett",
      "Bettdecke",
      "Kissen"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-30-zahl",
     "frage": "Welche Zahl hat das Bild «Kleiderschrank»?",
     "antwort": 30,
     "tipp": "Es ist eine Zahl von 21 bis 30, im Bereich «Schlafzimmer»."
    },
    {
     "typ": "auftrag",
     "id": "ml-schlafzimmer-knete",
     "art": "basteln",
     "titel": "Schlafzimmer aus Knete",
     "text": "Forme drei Bilder aus dem Bereich 21 bis 30 aus Ofenknete oder Knete, zum Beispiel «Bett», «Bettdecke» und «Kissen». Klebe kleine Zahlenfähnchen daran und stell sie in der richtigen Reihenfolge auf."
    },
    {
     "typ": "auftrag",
     "id": "ml-schlafzimmer-gang",
     "art": "bewegen",
     "titel": "Rundgang 21 bis 30",
     "text": "Geh die Bilder 21 bis 30 der Reihe nach ab, in echt oder in Gedanken. Sag bei jedem Bild laut die Zahl dazu. Schaffst du es danach auch rückwärts von 30 bis 21?"
    }
   ]
  },
  {
   "id": "ml-bad",
   "name": "Badezimmer 31–40",
   "icon": "🛁",
   "warum": {
    "frage": "Was siehst du alles, wenn du morgens ins Bad kommst?",
    "text": "Die Bilder 31 bis 40 gehören ins Badezimmer. Je genauer du dir die Dinge dort vorstellst, desto schneller fällt dir später die passende Zahl ein."
   },
   "karten": [
    {
     "typ": "frage",
     "id": "ml-31-bild",
     "frage": "Welches Bild gehört zur 31?",
     "antwort": "Badewanne",
     "falsch": [
      "Duschschlauch",
      "Schwamm",
      "Seife"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-31-zahl",
     "frage": "Welche Zahl hat das Bild «Badewanne»?",
     "antwort": 31,
     "tipp": "Es ist eine Zahl von 31 bis 40, im Bereich «Badezimmer»."
    },
    {
     "typ": "frage",
     "id": "ml-32-bild",
     "frage": "Welches Bild gehört zur 32?",
     "antwort": "Duschschlauch",
     "falsch": [
      "Schwamm",
      "Seife",
      "Handtücher"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-32-zahl",
     "frage": "Welche Zahl hat das Bild «Duschschlauch»?",
     "antwort": 32,
     "tipp": "Es ist eine Zahl von 31 bis 40, im Bereich «Badezimmer»."
    },
    {
     "typ": "frage",
     "id": "ml-33-bild",
     "frage": "Welches Bild gehört zur 33?",
     "antwort": "Schwamm",
     "falsch": [
      "Seife",
      "Handtücher",
      "Medizinschrank"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-33-zahl",
     "frage": "Welche Zahl hat das Bild «Schwamm»?",
     "antwort": 33,
     "tipp": "Es ist eine Zahl von 31 bis 40, im Bereich «Badezimmer»."
    },
    {
     "typ": "frage",
     "id": "ml-34-bild",
     "frage": "Welches Bild gehört zur 34?",
     "antwort": "Seife",
     "falsch": [
      "Handtücher",
      "Medizinschrank",
      "Waschbecken"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-34-zahl",
     "frage": "Welche Zahl hat das Bild «Seife»?",
     "antwort": 34,
     "tipp": "Es ist eine Zahl von 31 bis 40, im Bereich «Badezimmer»."
    },
    {
     "typ": "frage",
     "id": "ml-35-bild",
     "frage": "Welches Bild gehört zur 35?",
     "antwort": "Handtücher",
     "falsch": [
      "Medizinschrank",
      "Waschbecken",
      "Rasierapparat"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-35-zahl",
     "frage": "Welche Zahl hat das Bild «Handtücher»?",
     "antwort": 35,
     "tipp": "Es ist eine Zahl von 31 bis 40, im Bereich «Badezimmer»."
    },
    {
     "typ": "frage",
     "id": "ml-36-bild",
     "frage": "Welches Bild gehört zur 36?",
     "antwort": "Medizinschrank",
     "falsch": [
      "Waschbecken",
      "Rasierapparat",
      "Zahnbürste"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-36-zahl",
     "frage": "Welche Zahl hat das Bild «Medizinschrank»?",
     "antwort": 36,
     "tipp": "Es ist eine Zahl von 31 bis 40, im Bereich «Badezimmer»."
    },
    {
     "typ": "frage",
     "id": "ml-37-bild",
     "frage": "Welches Bild gehört zur 37?",
     "antwort": "Waschbecken",
     "falsch": [
      "Rasierapparat",
      "Zahnbürste",
      "Toilette"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-37-zahl",
     "frage": "Welche Zahl hat das Bild «Waschbecken»?",
     "antwort": 37,
     "tipp": "Es ist eine Zahl von 31 bis 40, im Bereich «Badezimmer»."
    },
    {
     "typ": "frage",
     "id": "ml-38-bild",
     "frage": "Welches Bild gehört zur 38?",
     "antwort": "Rasierapparat",
     "falsch": [
      "Zahnbürste",
      "Toilette",
      "Badewanne"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-38-zahl",
     "frage": "Welche Zahl hat das Bild «Rasierapparat»?",
     "antwort": 38,
     "tipp": "Es ist eine Zahl von 31 bis 40, im Bereich «Badezimmer»."
    },
    {
     "typ": "frage",
     "id": "ml-39-bild",
     "frage": "Welches Bild gehört zur 39?",
     "antwort": "Zahnbürste",
     "falsch": [
      "Toilette",
      "Badewanne",
      "Duschschlauch"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-39-zahl",
     "frage": "Welche Zahl hat das Bild «Zahnbürste»?",
     "antwort": 39,
     "tipp": "Es ist eine Zahl von 31 bis 40, im Bereich «Badezimmer»."
    },
    {
     "typ": "frage",
     "id": "ml-40-bild",
     "frage": "Welches Bild gehört zur 40?",
     "antwort": "Toilette",
     "falsch": [
      "Badewanne",
      "Duschschlauch",
      "Schwamm"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-40-zahl",
     "frage": "Welche Zahl hat das Bild «Toilette»?",
     "antwort": 40,
     "tipp": "Es ist eine Zahl von 31 bis 40, im Bereich «Badezimmer»."
    },
    {
     "typ": "auftrag",
     "id": "ml-bad-knete",
     "art": "basteln",
     "titel": "Badezimmer aus Knete",
     "text": "Forme drei Bilder aus dem Bereich 31 bis 40 aus Ofenknete oder Knete, zum Beispiel «Badewanne», «Duschschlauch» und «Schwamm». Klebe kleine Zahlenfähnchen daran und stell sie in der richtigen Reihenfolge auf."
    },
    {
     "typ": "auftrag",
     "id": "ml-bad-gang",
     "art": "bewegen",
     "titel": "Rundgang 31 bis 40",
     "text": "Geh die Bilder 31 bis 40 der Reihe nach ab, in echt oder in Gedanken. Sag bei jedem Bild laut die Zahl dazu. Schaffst du es danach auch rückwärts von 40 bis 31?"
    }
   ]
  },
  {
   "id": "ml-kueche",
   "name": "Küche 41–50",
   "icon": "🍳",
   "warum": {
    "frage": "Was holst du aus der Küche, wenn {hund} Hunger hat?",
    "text": "Die Bilder 41 bis 50 stehen in der Küche. Du kennst sie alle aus dem Alltag, deshalb lassen sie sich leicht in Geschichten einbauen."
   },
   "karten": [
    {
     "typ": "frage",
     "id": "ml-41-bild",
     "frage": "Welches Bild gehört zur 41?",
     "antwort": "Herd",
     "falsch": [
      "Pfanne",
      "Spülbecken",
      "Papierkorb"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-41-zahl",
     "frage": "Welche Zahl hat das Bild «Herd»?",
     "antwort": 41,
     "tipp": "Es ist eine Zahl von 41 bis 50, im Bereich «Küche»."
    },
    {
     "typ": "frage",
     "id": "ml-42-bild",
     "frage": "Welches Bild gehört zur 42?",
     "antwort": "Pfanne",
     "falsch": [
      "Spülbecken",
      "Papierkorb",
      "Kühlschrank"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-42-zahl",
     "frage": "Welche Zahl hat das Bild «Pfanne»?",
     "antwort": 42,
     "tipp": "Es ist eine Zahl von 41 bis 50, im Bereich «Küche»."
    },
    {
     "typ": "frage",
     "id": "ml-43-bild",
     "frage": "Welches Bild gehört zur 43?",
     "antwort": "Spülbecken",
     "falsch": [
      "Papierkorb",
      "Kühlschrank",
      "Milch"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-43-zahl",
     "frage": "Welche Zahl hat das Bild «Spülbecken»?",
     "antwort": 43,
     "tipp": "Es ist eine Zahl von 41 bis 50, im Bereich «Küche»."
    },
    {
     "typ": "frage",
     "id": "ml-44-bild",
     "frage": "Welches Bild gehört zur 44?",
     "antwort": "Papierkorb",
     "falsch": [
      "Kühlschrank",
      "Milch",
      "Butter"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-44-zahl",
     "frage": "Welche Zahl hat das Bild «Papierkorb»?",
     "antwort": 44,
     "tipp": "Es ist eine Zahl von 41 bis 50, im Bereich «Küche»."
    },
    {
     "typ": "frage",
     "id": "ml-45-bild",
     "frage": "Welches Bild gehört zur 45?",
     "antwort": "Kühlschrank",
     "falsch": [
      "Milch",
      "Butter",
      "Mikrowelle"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-45-zahl",
     "frage": "Welche Zahl hat das Bild «Kühlschrank»?",
     "antwort": 45,
     "tipp": "Es ist eine Zahl von 41 bis 50, im Bereich «Küche»."
    },
    {
     "typ": "frage",
     "id": "ml-46-bild",
     "frage": "Welches Bild gehört zur 46?",
     "antwort": "Milch",
     "falsch": [
      "Butter",
      "Mikrowelle",
      "Teller"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-46-zahl",
     "frage": "Welche Zahl hat das Bild «Milch»?",
     "antwort": 46,
     "tipp": "Es ist eine Zahl von 41 bis 50, im Bereich «Küche»."
    },
    {
     "typ": "frage",
     "id": "ml-47-bild",
     "frage": "Welches Bild gehört zur 47?",
     "antwort": "Butter",
     "falsch": [
      "Mikrowelle",
      "Teller",
      "Besteck"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-47-zahl",
     "frage": "Welche Zahl hat das Bild «Butter»?",
     "antwort": 47,
     "tipp": "Es ist eine Zahl von 41 bis 50, im Bereich «Küche»."
    },
    {
     "typ": "frage",
     "id": "ml-48-bild",
     "frage": "Welches Bild gehört zur 48?",
     "antwort": "Mikrowelle",
     "falsch": [
      "Teller",
      "Besteck",
      "Herd"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-48-zahl",
     "frage": "Welche Zahl hat das Bild «Mikrowelle»?",
     "antwort": 48,
     "tipp": "Es ist eine Zahl von 41 bis 50, im Bereich «Küche»."
    },
    {
     "typ": "frage",
     "id": "ml-49-bild",
     "frage": "Welches Bild gehört zur 49?",
     "antwort": "Teller",
     "falsch": [
      "Besteck",
      "Herd",
      "Pfanne"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-49-zahl",
     "frage": "Welche Zahl hat das Bild «Teller»?",
     "antwort": 49,
     "tipp": "Es ist eine Zahl von 41 bis 50, im Bereich «Küche»."
    },
    {
     "typ": "frage",
     "id": "ml-50-bild",
     "frage": "Welches Bild gehört zur 50?",
     "antwort": "Besteck",
     "falsch": [
      "Herd",
      "Pfanne",
      "Spülbecken"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-50-zahl",
     "frage": "Welche Zahl hat das Bild «Besteck»?",
     "antwort": 50,
     "tipp": "Es ist eine Zahl von 41 bis 50, im Bereich «Küche»."
    },
    {
     "typ": "auftrag",
     "id": "ml-kueche-knete",
     "art": "basteln",
     "titel": "Küche aus Knete",
     "text": "Forme drei Bilder aus dem Bereich 41 bis 50 aus Ofenknete oder Knete, zum Beispiel «Herd», «Pfanne» und «Spülbecken». Klebe kleine Zahlenfähnchen daran und stell sie in der richtigen Reihenfolge auf."
    },
    {
     "typ": "auftrag",
     "id": "ml-kueche-gang",
     "art": "bewegen",
     "titel": "Rundgang 41 bis 50",
     "text": "Geh die Bilder 41 bis 50 der Reihe nach ab, in echt oder in Gedanken. Sag bei jedem Bild laut die Zahl dazu. Schaffst du es danach auch rückwärts von 50 bis 41?"
    }
   ]
  },
  {
   "id": "ml-wohnzimmer",
   "name": "Wohnzimmer 51–60",
   "icon": "🛋️",
   "warum": {
    "frage": "Wo liegt {hund} am liebsten im Wohnzimmer?",
    "text": "Die Bilder 51 bis 60 sind im Wohnzimmer. Geh in Gedanken einmal im Kreis durch den Raum und tippe jedes Ding an."
   },
   "karten": [
    {
     "typ": "frage",
     "id": "ml-51-bild",
     "frage": "Welches Bild gehört zur 51?",
     "antwort": "Sofa",
     "falsch": [
      "Tisch",
      "Lampe",
      "Bücherregal"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-51-zahl",
     "frage": "Welche Zahl hat das Bild «Sofa»?",
     "antwort": 51,
     "tipp": "Es ist eine Zahl von 51 bis 60, im Bereich «Wohnzimmer»."
    },
    {
     "typ": "frage",
     "id": "ml-52-bild",
     "frage": "Welches Bild gehört zur 52?",
     "antwort": "Tisch",
     "falsch": [
      "Lampe",
      "Bücherregal",
      "Fernseher"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-52-zahl",
     "frage": "Welche Zahl hat das Bild «Tisch»?",
     "antwort": 52,
     "tipp": "Es ist eine Zahl von 51 bis 60, im Bereich «Wohnzimmer»."
    },
    {
     "typ": "frage",
     "id": "ml-53-bild",
     "frage": "Welches Bild gehört zur 53?",
     "antwort": "Lampe",
     "falsch": [
      "Bücherregal",
      "Fernseher",
      "Fernbedienung"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-53-zahl",
     "frage": "Welche Zahl hat das Bild «Lampe»?",
     "antwort": 53,
     "tipp": "Es ist eine Zahl von 51 bis 60, im Bereich «Wohnzimmer»."
    },
    {
     "typ": "frage",
     "id": "ml-54-bild",
     "frage": "Welches Bild gehört zur 54?",
     "antwort": "Bücherregal",
     "falsch": [
      "Fernseher",
      "Fernbedienung",
      "Videorekorder"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-54-zahl",
     "frage": "Welche Zahl hat das Bild «Bücherregal»?",
     "antwort": 54,
     "tipp": "Es ist eine Zahl von 51 bis 60, im Bereich «Wohnzimmer»."
    },
    {
     "typ": "frage",
     "id": "ml-55-bild",
     "frage": "Welches Bild gehört zur 55?",
     "antwort": "Fernseher",
     "falsch": [
      "Fernbedienung",
      "Videorekorder",
      "Stereoanlage"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-55-zahl",
     "frage": "Welche Zahl hat das Bild «Fernseher»?",
     "antwort": 55,
     "tipp": "Es ist eine Zahl von 51 bis 60, im Bereich «Wohnzimmer»."
    },
    {
     "typ": "frage",
     "id": "ml-56-bild",
     "frage": "Welches Bild gehört zur 56?",
     "antwort": "Fernbedienung",
     "falsch": [
      "Videorekorder",
      "Stereoanlage",
      "Pflanze"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-56-zahl",
     "frage": "Welche Zahl hat das Bild «Fernbedienung»?",
     "antwort": 56,
     "tipp": "Es ist eine Zahl von 51 bis 60, im Bereich «Wohnzimmer»."
    },
    {
     "typ": "frage",
     "id": "ml-57-bild",
     "frage": "Welches Bild gehört zur 57?",
     "antwort": "Videorekorder",
     "falsch": [
      "Stereoanlage",
      "Pflanze",
      "Teppich"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-57-zahl",
     "frage": "Welche Zahl hat das Bild «Videorekorder»?",
     "antwort": 57,
     "tipp": "Es ist eine Zahl von 51 bis 60, im Bereich «Wohnzimmer»."
    },
    {
     "typ": "frage",
     "id": "ml-58-bild",
     "frage": "Welches Bild gehört zur 58?",
     "antwort": "Stereoanlage",
     "falsch": [
      "Pflanze",
      "Teppich",
      "Sofa"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-58-zahl",
     "frage": "Welche Zahl hat das Bild «Stereoanlage»?",
     "antwort": 58,
     "tipp": "Es ist eine Zahl von 51 bis 60, im Bereich «Wohnzimmer»."
    },
    {
     "typ": "frage",
     "id": "ml-59-bild",
     "frage": "Welches Bild gehört zur 59?",
     "antwort": "Pflanze",
     "falsch": [
      "Teppich",
      "Sofa",
      "Tisch"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-59-zahl",
     "frage": "Welche Zahl hat das Bild «Pflanze»?",
     "antwort": 59,
     "tipp": "Es ist eine Zahl von 51 bis 60, im Bereich «Wohnzimmer»."
    },
    {
     "typ": "frage",
     "id": "ml-60-bild",
     "frage": "Welches Bild gehört zur 60?",
     "antwort": "Teppich",
     "falsch": [
      "Sofa",
      "Tisch",
      "Lampe"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-60-zahl",
     "frage": "Welche Zahl hat das Bild «Teppich»?",
     "antwort": 60,
     "tipp": "Es ist eine Zahl von 51 bis 60, im Bereich «Wohnzimmer»."
    },
    {
     "typ": "auftrag",
     "id": "ml-wohnzimmer-knete",
     "art": "basteln",
     "titel": "Wohnzimmer aus Knete",
     "text": "Forme drei Bilder aus dem Bereich 51 bis 60 aus Ofenknete oder Knete, zum Beispiel «Sofa», «Tisch» und «Lampe». Klebe kleine Zahlenfähnchen daran und stell sie in der richtigen Reihenfolge auf."
    },
    {
     "typ": "auftrag",
     "id": "ml-wohnzimmer-gang",
     "art": "bewegen",
     "titel": "Rundgang 51 bis 60",
     "text": "Geh die Bilder 51 bis 60 der Reihe nach ab, in echt oder in Gedanken. Sag bei jedem Bild laut die Zahl dazu. Schaffst du es danach auch rückwärts von 60 bis 51?"
    }
   ]
  },
  {
   "id": "ml-garten",
   "name": "Garten 61–70",
   "icon": "🌷",
   "warum": {
    "frage": "Was entdeckt {hund} draußen im Garten?",
    "text": "Die Bilder 61 bis 70 findest du im Garten. Draußen sind die Dinge oft groß und bunt, das hilft beim Merken."
   },
   "karten": [
    {
     "typ": "frage",
     "id": "ml-61-bild",
     "frage": "Welches Bild gehört zur 61?",
     "antwort": "Weg",
     "falsch": [
      "Zaun",
      "Sandkasten",
      "Schaufel"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-61-zahl",
     "frage": "Welche Zahl hat das Bild «Weg»?",
     "antwort": 61,
     "tipp": "Es ist eine Zahl von 61 bis 70, im Bereich «Garten»."
    },
    {
     "typ": "frage",
     "id": "ml-62-bild",
     "frage": "Welches Bild gehört zur 62?",
     "antwort": "Zaun",
     "falsch": [
      "Sandkasten",
      "Schaufel",
      "Rasenmäher"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-62-zahl",
     "frage": "Welche Zahl hat das Bild «Zaun»?",
     "antwort": 62,
     "tipp": "Es ist eine Zahl von 61 bis 70, im Bereich «Garten»."
    },
    {
     "typ": "frage",
     "id": "ml-63-bild",
     "frage": "Welches Bild gehört zur 63?",
     "antwort": "Sandkasten",
     "falsch": [
      "Schaufel",
      "Rasenmäher",
      "Rasen"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-63-zahl",
     "frage": "Welche Zahl hat das Bild «Sandkasten»?",
     "antwort": 63,
     "tipp": "Es ist eine Zahl von 61 bis 70, im Bereich «Garten»."
    },
    {
     "typ": "frage",
     "id": "ml-64-bild",
     "frage": "Welches Bild gehört zur 64?",
     "antwort": "Schaufel",
     "falsch": [
      "Rasenmäher",
      "Rasen",
      "Gartenschlauch"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-64-zahl",
     "frage": "Welche Zahl hat das Bild «Schaufel»?",
     "antwort": 64,
     "tipp": "Es ist eine Zahl von 61 bis 70, im Bereich «Garten»."
    },
    {
     "typ": "frage",
     "id": "ml-65-bild",
     "frage": "Welches Bild gehört zur 65?",
     "antwort": "Rasenmäher",
     "falsch": [
      "Rasen",
      "Gartenschlauch",
      "Gartenmöbel"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-65-zahl",
     "frage": "Welche Zahl hat das Bild «Rasenmäher»?",
     "antwort": 65,
     "tipp": "Es ist eine Zahl von 61 bis 70, im Bereich «Garten»."
    },
    {
     "typ": "frage",
     "id": "ml-66-bild",
     "frage": "Welches Bild gehört zur 66?",
     "antwort": "Rasen",
     "falsch": [
      "Gartenschlauch",
      "Gartenmöbel",
      "Schaukel"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-66-zahl",
     "frage": "Welche Zahl hat das Bild «Rasen»?",
     "antwort": 66,
     "tipp": "Es ist eine Zahl von 61 bis 70, im Bereich «Garten»."
    },
    {
     "typ": "frage",
     "id": "ml-67-bild",
     "frage": "Welches Bild gehört zur 67?",
     "antwort": "Gartenschlauch",
     "falsch": [
      "Gartenmöbel",
      "Schaukel",
      "Brunnen"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-67-zahl",
     "frage": "Welche Zahl hat das Bild «Gartenschlauch»?",
     "antwort": 67,
     "tipp": "Es ist eine Zahl von 61 bis 70, im Bereich «Garten»."
    },
    {
     "typ": "frage",
     "id": "ml-68-bild",
     "frage": "Welches Bild gehört zur 68?",
     "antwort": "Gartenmöbel",
     "falsch": [
      "Schaukel",
      "Brunnen",
      "Weg"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-68-zahl",
     "frage": "Welche Zahl hat das Bild «Gartenmöbel»?",
     "antwort": 68,
     "tipp": "Es ist eine Zahl von 61 bis 70, im Bereich «Garten»."
    },
    {
     "typ": "frage",
     "id": "ml-69-bild",
     "frage": "Welches Bild gehört zur 69?",
     "antwort": "Schaukel",
     "falsch": [
      "Brunnen",
      "Weg",
      "Zaun"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-69-zahl",
     "frage": "Welche Zahl hat das Bild «Schaukel»?",
     "antwort": 69,
     "tipp": "Es ist eine Zahl von 61 bis 70, im Bereich «Garten»."
    },
    {
     "typ": "frage",
     "id": "ml-70-bild",
     "frage": "Welches Bild gehört zur 70?",
     "antwort": "Brunnen",
     "falsch": [
      "Weg",
      "Zaun",
      "Sandkasten"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-70-zahl",
     "frage": "Welche Zahl hat das Bild «Brunnen»?",
     "antwort": 70,
     "tipp": "Es ist eine Zahl von 61 bis 70, im Bereich «Garten»."
    },
    {
     "typ": "auftrag",
     "id": "ml-garten-knete",
     "art": "basteln",
     "titel": "Garten aus Knete",
     "text": "Forme drei Bilder aus dem Bereich 61 bis 70 aus Ofenknete oder Knete, zum Beispiel «Weg», «Zaun» und «Sandkasten». Klebe kleine Zahlenfähnchen daran und stell sie in der richtigen Reihenfolge auf."
    },
    {
     "typ": "auftrag",
     "id": "ml-garten-gang",
     "art": "bewegen",
     "titel": "Rundgang 61 bis 70",
     "text": "Geh die Bilder 61 bis 70 der Reihe nach ab, in echt oder in Gedanken. Sag bei jedem Bild laut die Zahl dazu. Schaffst du es danach auch rückwärts von 70 bis 61?"
    }
   ]
  },
  {
   "id": "ml-buero",
   "name": "Büro 71–80",
   "icon": "💻",
   "warum": {
    "frage": "Was braucht man am Schreibtisch für die Hausaufgaben?",
    "text": "Die Bilder 71 bis 80 stehen im Büro. Viele davon benutzt du selbst beim Lernen, so hast du sie jeden Tag vor Augen."
   },
   "karten": [
    {
     "typ": "frage",
     "id": "ml-71-bild",
     "frage": "Welches Bild gehört zur 71?",
     "antwort": "Bürotisch",
     "falsch": [
      "Papier",
      "Schreibzeug",
      "Telefon"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-71-zahl",
     "frage": "Welche Zahl hat das Bild «Bürotisch»?",
     "antwort": 71,
     "tipp": "Es ist eine Zahl von 71 bis 80, im Bereich «Büro»."
    },
    {
     "typ": "frage",
     "id": "ml-72-bild",
     "frage": "Welches Bild gehört zur 72?",
     "antwort": "Papier",
     "falsch": [
      "Schreibzeug",
      "Telefon",
      "Computer"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-72-zahl",
     "frage": "Welche Zahl hat das Bild «Papier»?",
     "antwort": 72,
     "tipp": "Es ist eine Zahl von 71 bis 80, im Bereich «Büro»."
    },
    {
     "typ": "frage",
     "id": "ml-73-bild",
     "frage": "Welches Bild gehört zur 73?",
     "antwort": "Schreibzeug",
     "falsch": [
      "Telefon",
      "Computer",
      "Tastatur"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-73-zahl",
     "frage": "Welche Zahl hat das Bild «Schreibzeug»?",
     "antwort": 73,
     "tipp": "Es ist eine Zahl von 71 bis 80, im Bereich «Büro»."
    },
    {
     "typ": "frage",
     "id": "ml-74-bild",
     "frage": "Welches Bild gehört zur 74?",
     "antwort": "Telefon",
     "falsch": [
      "Computer",
      "Tastatur",
      "Drucker"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-74-zahl",
     "frage": "Welche Zahl hat das Bild «Telefon»?",
     "antwort": 74,
     "tipp": "Es ist eine Zahl von 71 bis 80, im Bereich «Büro»."
    },
    {
     "typ": "frage",
     "id": "ml-75-bild",
     "frage": "Welches Bild gehört zur 75?",
     "antwort": "Computer",
     "falsch": [
      "Tastatur",
      "Drucker",
      "Kabel"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-75-zahl",
     "frage": "Welche Zahl hat das Bild «Computer»?",
     "antwort": 75,
     "tipp": "Es ist eine Zahl von 71 bis 80, im Bereich «Büro»."
    },
    {
     "typ": "frage",
     "id": "ml-76-bild",
     "frage": "Welches Bild gehört zur 76?",
     "antwort": "Tastatur",
     "falsch": [
      "Drucker",
      "Kabel",
      "Aktenordner"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-76-zahl",
     "frage": "Welche Zahl hat das Bild «Tastatur»?",
     "antwort": 76,
     "tipp": "Es ist eine Zahl von 71 bis 80, im Bereich «Büro»."
    },
    {
     "typ": "frage",
     "id": "ml-77-bild",
     "frage": "Welches Bild gehört zur 77?",
     "antwort": "Drucker",
     "falsch": [
      "Kabel",
      "Aktenordner",
      "Faxgerät"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-77-zahl",
     "frage": "Welche Zahl hat das Bild «Drucker»?",
     "antwort": 77,
     "tipp": "Es ist eine Zahl von 71 bis 80, im Bereich «Büro»."
    },
    {
     "typ": "frage",
     "id": "ml-78-bild",
     "frage": "Welches Bild gehört zur 78?",
     "antwort": "Kabel",
     "falsch": [
      "Aktenordner",
      "Faxgerät",
      "Bürotisch"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-78-zahl",
     "frage": "Welche Zahl hat das Bild «Kabel»?",
     "antwort": 78,
     "tipp": "Es ist eine Zahl von 71 bis 80, im Bereich «Büro»."
    },
    {
     "typ": "frage",
     "id": "ml-79-bild",
     "frage": "Welches Bild gehört zur 79?",
     "antwort": "Aktenordner",
     "falsch": [
      "Faxgerät",
      "Bürotisch",
      "Papier"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-79-zahl",
     "frage": "Welche Zahl hat das Bild «Aktenordner»?",
     "antwort": 79,
     "tipp": "Es ist eine Zahl von 71 bis 80, im Bereich «Büro»."
    },
    {
     "typ": "frage",
     "id": "ml-80-bild",
     "frage": "Welches Bild gehört zur 80?",
     "antwort": "Faxgerät",
     "falsch": [
      "Bürotisch",
      "Papier",
      "Schreibzeug"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-80-zahl",
     "frage": "Welche Zahl hat das Bild «Faxgerät»?",
     "antwort": 80,
     "tipp": "Es ist eine Zahl von 71 bis 80, im Bereich «Büro»."
    },
    {
     "typ": "auftrag",
     "id": "ml-buero-knete",
     "art": "basteln",
     "titel": "Büro aus Knete",
     "text": "Forme drei Bilder aus dem Bereich 71 bis 80 aus Ofenknete oder Knete, zum Beispiel «Bürotisch», «Papier» und «Schreibzeug». Klebe kleine Zahlenfähnchen daran und stell sie in der richtigen Reihenfolge auf."
    },
    {
     "typ": "auftrag",
     "id": "ml-buero-gang",
     "art": "bewegen",
     "titel": "Rundgang 71 bis 80",
     "text": "Geh die Bilder 71 bis 80 der Reihe nach ab, in echt oder in Gedanken. Sag bei jedem Bild laut die Zahl dazu. Schaffst du es danach auch rückwärts von 80 bis 71?"
    }
   ]
  },
  {
   "id": "ml-garage",
   "name": "Garage 81–90",
   "icon": "🚗",
   "warum": {
    "frage": "Was gehört alles zu einem Auto?",
    "text": "Die Bilder 81 bis 90 sind in der Garage am Auto. Stell dir vor, wie du einmal um das Auto herum und dann hineingehst."
   },
   "karten": [
    {
     "typ": "frage",
     "id": "ml-81-bild",
     "frage": "Welches Bild gehört zur 81?",
     "antwort": "Stoßstange",
     "falsch": [
      "Motorhaube",
      "Scheibenwischer",
      "Scheibe"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-81-zahl",
     "frage": "Welche Zahl hat das Bild «Stoßstange»?",
     "antwort": 81,
     "tipp": "Es ist eine Zahl von 81 bis 90, im Bereich «Garage»."
    },
    {
     "typ": "frage",
     "id": "ml-82-bild",
     "frage": "Welches Bild gehört zur 82?",
     "antwort": "Motorhaube",
     "falsch": [
      "Scheibenwischer",
      "Scheibe",
      "Lenkrad"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-82-zahl",
     "frage": "Welche Zahl hat das Bild «Motorhaube»?",
     "antwort": 82,
     "tipp": "Es ist eine Zahl von 81 bis 90, im Bereich «Garage»."
    },
    {
     "typ": "frage",
     "id": "ml-83-bild",
     "frage": "Welches Bild gehört zur 83?",
     "antwort": "Scheibenwischer",
     "falsch": [
      "Scheibe",
      "Lenkrad",
      "Hupe"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-83-zahl",
     "frage": "Welche Zahl hat das Bild «Scheibenwischer»?",
     "antwort": 83,
     "tipp": "Es ist eine Zahl von 81 bis 90, im Bereich «Garage»."
    },
    {
     "typ": "frage",
     "id": "ml-84-bild",
     "frage": "Welches Bild gehört zur 84?",
     "antwort": "Scheibe",
     "falsch": [
      "Lenkrad",
      "Hupe",
      "Schaltknüppel"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-84-zahl",
     "frage": "Welche Zahl hat das Bild «Scheibe»?",
     "antwort": 84,
     "tipp": "Es ist eine Zahl von 81 bis 90, im Bereich «Garage»."
    },
    {
     "typ": "frage",
     "id": "ml-85-bild",
     "frage": "Welches Bild gehört zur 85?",
     "antwort": "Lenkrad",
     "falsch": [
      "Hupe",
      "Schaltknüppel",
      "Autoradio"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-85-zahl",
     "frage": "Welche Zahl hat das Bild «Lenkrad»?",
     "antwort": 85,
     "tipp": "Es ist eine Zahl von 81 bis 90, im Bereich «Garage»."
    },
    {
     "typ": "frage",
     "id": "ml-86-bild",
     "frage": "Welches Bild gehört zur 86?",
     "antwort": "Hupe",
     "falsch": [
      "Schaltknüppel",
      "Autoradio",
      "Handschuhfach"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-86-zahl",
     "frage": "Welche Zahl hat das Bild «Hupe»?",
     "antwort": 86,
     "tipp": "Es ist eine Zahl von 81 bis 90, im Bereich «Garage»."
    },
    {
     "typ": "frage",
     "id": "ml-87-bild",
     "frage": "Welches Bild gehört zur 87?",
     "antwort": "Schaltknüppel",
     "falsch": [
      "Autoradio",
      "Handschuhfach",
      "Kofferraum"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-87-zahl",
     "frage": "Welche Zahl hat das Bild «Schaltknüppel»?",
     "antwort": 87,
     "tipp": "Es ist eine Zahl von 81 bis 90, im Bereich «Garage»."
    },
    {
     "typ": "frage",
     "id": "ml-88-bild",
     "frage": "Welches Bild gehört zur 88?",
     "antwort": "Autoradio",
     "falsch": [
      "Handschuhfach",
      "Kofferraum",
      "Stoßstange"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-88-zahl",
     "frage": "Welche Zahl hat das Bild «Autoradio»?",
     "antwort": 88,
     "tipp": "Es ist eine Zahl von 81 bis 90, im Bereich «Garage»."
    },
    {
     "typ": "frage",
     "id": "ml-89-bild",
     "frage": "Welches Bild gehört zur 89?",
     "antwort": "Handschuhfach",
     "falsch": [
      "Kofferraum",
      "Stoßstange",
      "Motorhaube"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-89-zahl",
     "frage": "Welche Zahl hat das Bild «Handschuhfach»?",
     "antwort": 89,
     "tipp": "Es ist eine Zahl von 81 bis 90, im Bereich «Garage»."
    },
    {
     "typ": "frage",
     "id": "ml-90-bild",
     "frage": "Welches Bild gehört zur 90?",
     "antwort": "Kofferraum",
     "falsch": [
      "Stoßstange",
      "Motorhaube",
      "Scheibenwischer"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-90-zahl",
     "frage": "Welche Zahl hat das Bild «Kofferraum»?",
     "antwort": 90,
     "tipp": "Es ist eine Zahl von 81 bis 90, im Bereich «Garage»."
    },
    {
     "typ": "auftrag",
     "id": "ml-garage-knete",
     "art": "basteln",
     "titel": "Garage aus Knete",
     "text": "Forme drei Bilder aus dem Bereich 81 bis 90 aus Ofenknete oder Knete, zum Beispiel «Stoßstange», «Motorhaube» und «Scheibenwischer». Klebe kleine Zahlenfähnchen daran und stell sie in der richtigen Reihenfolge auf."
    },
    {
     "typ": "auftrag",
     "id": "ml-garage-gang",
     "art": "bewegen",
     "titel": "Rundgang 81 bis 90",
     "text": "Geh die Bilder 81 bis 90 der Reihe nach ab, in echt oder in Gedanken. Sag bei jedem Bild laut die Zahl dazu. Schaffst du es danach auch rückwärts von 90 bis 81?"
    }
   ]
  },
  {
   "id": "ml-koerper",
   "name": "Körper 91–100",
   "icon": "🙆",
   "warum": {
    "frage": "Wie kannst du dir etwas merken, wenn gerade gar nichts in der Nähe ist?",
    "text": "Die Bilder 91 bis 100 sind dein eigener Körper, von den Füßen bis zu den Haaren. Den hast du immer dabei, auch in jeder Klassenarbeit."
   },
   "karten": [
    {
     "typ": "frage",
     "id": "ml-91-bild",
     "frage": "Welches Bild gehört zur 91?",
     "antwort": "Füße",
     "falsch": [
      "Knie",
      "Oberschenkel",
      "Gesäß"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-91-zahl",
     "frage": "Welche Zahl hat das Bild «Füße»?",
     "antwort": 91,
     "tipp": "Es ist eine Zahl von 91 bis 100, im Bereich «Körper»."
    },
    {
     "typ": "frage",
     "id": "ml-92-bild",
     "frage": "Welches Bild gehört zur 92?",
     "antwort": "Knie",
     "falsch": [
      "Oberschenkel",
      "Gesäß",
      "Hüfte"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-92-zahl",
     "frage": "Welche Zahl hat das Bild «Knie»?",
     "antwort": 92,
     "tipp": "Es ist eine Zahl von 91 bis 100, im Bereich «Körper»."
    },
    {
     "typ": "frage",
     "id": "ml-93-bild",
     "frage": "Welches Bild gehört zur 93?",
     "antwort": "Oberschenkel",
     "falsch": [
      "Gesäß",
      "Hüfte",
      "Brust"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-93-zahl",
     "frage": "Welche Zahl hat das Bild «Oberschenkel»?",
     "antwort": 93,
     "tipp": "Es ist eine Zahl von 91 bis 100, im Bereich «Körper»."
    },
    {
     "typ": "frage",
     "id": "ml-94-bild",
     "frage": "Welches Bild gehört zur 94?",
     "antwort": "Gesäß",
     "falsch": [
      "Hüfte",
      "Brust",
      "Schulter"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-94-zahl",
     "frage": "Welche Zahl hat das Bild «Gesäß»?",
     "antwort": 94,
     "tipp": "Es ist eine Zahl von 91 bis 100, im Bereich «Körper»."
    },
    {
     "typ": "frage",
     "id": "ml-95-bild",
     "frage": "Welches Bild gehört zur 95?",
     "antwort": "Hüfte",
     "falsch": [
      "Brust",
      "Schulter",
      "Hals"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-95-zahl",
     "frage": "Welche Zahl hat das Bild «Hüfte»?",
     "antwort": 95,
     "tipp": "Es ist eine Zahl von 91 bis 100, im Bereich «Körper»."
    },
    {
     "typ": "frage",
     "id": "ml-96-bild",
     "frage": "Welches Bild gehört zur 96?",
     "antwort": "Brust",
     "falsch": [
      "Schulter",
      "Hals",
      "Gesicht"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-96-zahl",
     "frage": "Welche Zahl hat das Bild «Brust»?",
     "antwort": 96,
     "tipp": "Es ist eine Zahl von 91 bis 100, im Bereich «Körper»."
    },
    {
     "typ": "frage",
     "id": "ml-97-bild",
     "frage": "Welches Bild gehört zur 97?",
     "antwort": "Schulter",
     "falsch": [
      "Hals",
      "Gesicht",
      "Haare"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-97-zahl",
     "frage": "Welche Zahl hat das Bild «Schulter»?",
     "antwort": 97,
     "tipp": "Es ist eine Zahl von 91 bis 100, im Bereich «Körper»."
    },
    {
     "typ": "frage",
     "id": "ml-98-bild",
     "frage": "Welches Bild gehört zur 98?",
     "antwort": "Hals",
     "falsch": [
      "Gesicht",
      "Haare",
      "Füße"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-98-zahl",
     "frage": "Welche Zahl hat das Bild «Hals»?",
     "antwort": 98,
     "tipp": "Es ist eine Zahl von 91 bis 100, im Bereich «Körper»."
    },
    {
     "typ": "frage",
     "id": "ml-99-bild",
     "frage": "Welches Bild gehört zur 99?",
     "antwort": "Gesicht",
     "falsch": [
      "Haare",
      "Füße",
      "Knie"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-99-zahl",
     "frage": "Welche Zahl hat das Bild «Gesicht»?",
     "antwort": 99,
     "tipp": "Es ist eine Zahl von 91 bis 100, im Bereich «Körper»."
    },
    {
     "typ": "frage",
     "id": "ml-100-bild",
     "frage": "Welches Bild gehört zur 100?",
     "antwort": "Haare",
     "falsch": [
      "Füße",
      "Knie",
      "Oberschenkel"
     ],
     "schreiben": true
    },
    {
     "typ": "zahl",
     "id": "ml-100-zahl",
     "frage": "Welche Zahl hat das Bild «Haare»?",
     "antwort": 100,
     "tipp": "Es ist eine Zahl von 91 bis 100, im Bereich «Körper»."
    },
    {
     "typ": "auftrag",
     "id": "ml-koerper-knete",
     "art": "basteln",
     "titel": "Körper aus Knete",
     "text": "Forme drei Bilder aus dem Bereich 91 bis 100 aus Ofenknete oder Knete, zum Beispiel «Füße», «Knie» und «Oberschenkel». Klebe kleine Zahlenfähnchen daran und stell sie in der richtigen Reihenfolge auf."
    },
    {
     "typ": "auftrag",
     "id": "ml-koerper-gang",
     "art": "bewegen",
     "titel": "Rundgang 91 bis 100",
     "text": "Geh die Bilder 91 bis 100 der Reihe nach ab, in echt oder in Gedanken. Sag bei jedem Bild laut die Zahl dazu. Schaffst du es danach auch rückwärts von 100 bis 91?"
    }
   ]
  }
 ]
});
})(typeof window !== "undefined" ? window : globalThis);
