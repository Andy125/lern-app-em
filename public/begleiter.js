// Das Tier zum Pflegen und sein Zimmer. Alles als SVG gezeichnet, eigene Figuren, keine Bilddateien.
(function (root) {
  "use strict";

  const ARTEN = {
    hund: {
      // Labrador-Welpe in Foxred, etwas naturgetreuer gezeichnet: breiter Kopf, Schnauze mit großer schwarzer Nase,
      // weiche Hängeohren, hellere Brust, kräftige Pfoten
      name: "Hund", farbe: "#b8622a", bauch: "#d99a5c", dunkel: "#94491b", hell: "#cf8346", nase: 9,
      zeichne: (A, mood) => {
        const fell = "url(#ln-hund-fell)", kopf = "url(#ln-hund-kopf)", ohr = "url(#ln-hund-ohr)";
        let s = `<defs>
          <radialGradient id="ln-hund-kopf" cx="50%" cy="30%" r="70%"><stop offset="0" stop-color="${A.hell}"/><stop offset=".55" stop-color="${A.farbe}"/><stop offset="1" stop-color="${A.dunkel}"/></radialGradient>
          <radialGradient id="ln-hund-fell" cx="50%" cy="35%" r="75%"><stop offset="0" stop-color="${A.hell}"/><stop offset=".6" stop-color="${A.farbe}"/><stop offset="1" stop-color="${A.dunkel}"/></radialGradient>
          <linearGradient id="ln-hund-ohr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${A.farbe}"/><stop offset="1" stop-color="${A.dunkel}"/></linearGradient>
          <radialGradient id="ln-hund-brust" cx="50%" cy="35%" r="60%"><stop offset="0" stop-color="${A.bauch}"/><stop offset=".55" stop-color="${A.bauch}" stop-opacity=".8"/><stop offset="1" stop-color="${A.bauch}" stop-opacity="0"/></radialGradient>
        </defs>`;
        // Schwanz, Hinterbeine, Körper
        s += `<path class="wedel" d="M140 178 Q184 182 180 148" stroke="${A.farbe}" stroke-width="13" fill="none" stroke-linecap="round"/>`;
        s += `<ellipse cx="64" cy="168" rx="27" ry="23" fill="${fell}"/><ellipse cx="136" cy="168" rx="27" ry="23" fill="${fell}"/>`;
        s += `<ellipse cx="50" cy="190" rx="16" ry="7" fill="${A.farbe}"/><ellipse cx="150" cy="190" rx="16" ry="7" fill="${A.farbe}"/>`;
        s += `<path d="M62 126 Q54 176 74 192 L126 192 Q146 176 138 126 Q120 110 100 110 Q80 110 62 126 Z" fill="${fell}"/>`;
        s += `<ellipse cx="100" cy="140" rx="30" ry="30" fill="url(#ln-hund-brust)"/>`;
        // Vorderbeine mit großen Welpenpfoten
        s += `<path d="M77 136 Q74 166 76 188 L95 188 Q97 164 95 136 Z" fill="${A.farbe}"/><path d="M105 136 Q103 164 105 188 L124 188 Q126 166 123 136 Z" fill="${A.farbe}"/>`;
        s += `<path d="M82 140 Q80 164 82 184" stroke="${A.hell}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".6"/><path d="M110 140 Q108 164 110 184" stroke="${A.hell}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".6"/>`;
        s += `<ellipse cx="85" cy="190" rx="14" ry="8" fill="${A.hell}"/><ellipse cx="115" cy="190" rx="14" ry="8" fill="${A.hell}"/>`;
        s += `<path d="M80 186 L80 193 M85 185 L85 194 M90 186 L90 193 M110 186 L110 193 M115 185 L115 194 M120 186 L120 193" stroke="${A.dunkel}" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>`;
        // Kopf
        s += `<path d="M54 78 Q52 38 100 34 Q148 38 146 78 Q146 106 128 118 Q116 126 100 126 Q84 126 72 118 Q54 106 54 78 Z" fill="${kopf}"/>`;
        s += `<path d="M92 44 Q100 40 108 44" stroke="${A.dunkel}" stroke-width="2" fill="none" opacity=".35"/>`;
        // Schnauze mit hellerem Nasenrücken
        s += `<path d="M79 98 Q78 82 100 80 Q122 82 121 98 Q122 118 100 124 Q78 118 79 98 Z" fill="${A.farbe}"/>`;
        s += `<ellipse cx="100" cy="86" rx="9" ry="14" fill="${A.hell}" opacity=".55"/>`;
        s += `<path d="M84 112 Q100 122 116 112" stroke="${A.dunkel}" stroke-width="5" fill="none" opacity=".25" stroke-linecap="round"/>`;
        // Augen: dunkelbraun, mandelförmig, mit Lichtpunkt und leichtem Brauenschatten
        if (mood === "jubel" || mood === "mampf") s += `<path d="M73 84 Q82 75 91 84 M109 84 Q118 75 127 84" stroke="#2a1a12" stroke-width="4" fill="none" stroke-linecap="round"/>`;
        else s += `<path d="M71 75 Q81 69 90 75 M110 75 Q119 69 129 75" stroke="${A.dunkel}" stroke-width="3" fill="none" opacity=".55" stroke-linecap="round"/>`
          + `<ellipse class="auge" cx="82" cy="83" rx="7.5" ry="7" fill="#3b2316"/><ellipse class="auge" cx="118" cy="83" rx="7.5" ry="7" fill="#3b2316"/>`
          + `<circle cx="82" cy="83.5" r="4.6" fill="#140b07"/><circle cx="118" cy="83.5" r="4.6" fill="#140b07"/><circle cx="84.5" cy="80.5" r="2.1" fill="#fff"/><circle cx="120.5" cy="80.5" r="2.1" fill="#fff"/>`;
        // Nase: groß, schwarz, mit Glanz
        s += `<path d="M87 96 Q100 89 113 96 Q114 106 100 109 Q86 106 87 96 Z" fill="#231a17"/><ellipse cx="96" cy="95" rx="4.5" ry="2" fill="#fff" opacity=".35"/>`;
        s += `<ellipse cx="94" cy="101" rx="2.2" ry="1.6" fill="#000" opacity=".6"/><ellipse cx="106" cy="101" rx="2.2" ry="1.6" fill="#000" opacity=".6"/>`;
        // Maul
        if (mood === "jubel") s += `<path d="M86 112 Q100 130 114 112 Q100 117 86 112 Z" fill="#6b2a22"/><path d="M93 117 Q100 134 107 117 Z" fill="#e9858a"/>`;
        else if (mood === "mampf") s += `<ellipse class="kau" cx="100" cy="116" rx="8" ry="5" fill="#6b2a22"/>`;
        else s += `<path d="M100 109 L100 113 M100 113 Q93 119 87 114 M100 113 Q107 119 113 114" stroke="#3a1f14" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
        s += [[88, 107], [85, 103], [112, 107], [115, 103]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.1" fill="#3a1f14" opacity=".7"/>`).join("");
        // Hängeohren vor dem Kopf
        s += `<path d="M64 50 Q44 54 40 80 Q37 106 51 115 Q63 110 69 90 Q74 64 64 50 Z" fill="${ohr}"/>`;
        s += `<path d="M136 50 Q156 54 160 80 Q163 106 149 115 Q137 110 131 90 Q126 64 136 50 Z" fill="${ohr}"/>`;
        return s;
      },
    },
    katze: {
      name: "Katze", farbe: "#f2a65a", bauch: "#fde3c3", dunkel: "#d9853b", innen: "#f7b7b2",
      ohren: (A) => `<polygon points="60,62 56,16 94,44" fill="${A.farbe}"/><polygon points="66,54 63,28 85,45" fill="${A.innen}"/>
        <polygon points="140,62 144,16 106,44" fill="${A.farbe}"/><polygon points="134,54 137,28 115,45" fill="${A.innen}"/>`,
      schwanz: (A) => `<path d="M140 170 Q190 172 178 118" stroke="${A.farbe}" stroke-width="15" fill="none" stroke-linecap="round"/>`,
      gesicht: (A) => `<path d="M92 44 L95 56 M100 42 L100 56 M108 44 L105 56" stroke="${A.dunkel}" stroke-width="4" stroke-linecap="round"/>
        <path d="M58 98 L76 100 M58 108 L76 106 M142 98 L124 100 M142 108 L124 106" stroke="#7a5a44" stroke-width="2" stroke-linecap="round"/>`,
    },
    hase: {
      name: "Hase", farbe: "#e6e0d8", bauch: "#ffffff", dunkel: "#c9bfb2", innen: "#f6b8c4",
      ohren: (A) => `<ellipse cx="80" cy="30" rx="13" ry="36" fill="${A.farbe}" transform="rotate(-8 80 30)"/><ellipse cx="80" cy="32" rx="6" ry="27" fill="${A.innen}" transform="rotate(-8 80 32)"/>
        <ellipse cx="120" cy="30" rx="13" ry="36" fill="${A.farbe}" transform="rotate(8 120 30)"/><ellipse cx="120" cy="32" rx="6" ry="27" fill="${A.innen}" transform="rotate(8 120 32)"/>`,
      schwanz: () => `<circle cx="150" cy="170" r="14" fill="#ffffff"/>`,
      gesicht: () => `<rect x="95" y="108" width="5" height="8" rx="1.5" fill="#fff" stroke="#d8d0c6"/><rect x="100" y="108" width="5" height="8" rx="1.5" fill="#fff" stroke="#d8d0c6"/>`,
    },
    fuchs: {
      name: "Fuchs", farbe: "#e8743b", bauch: "#fff4e6", dunkel: "#5b3a29", innen: "#fff4e6",
      ohren: (A) => `<polygon points="58,62 52,12 94,42" fill="${A.farbe}"/><polygon points="55,30 52,12 66,22" fill="${A.dunkel}"/><polygon points="64,52 60,28 84,44" fill="${A.innen}"/>
        <polygon points="142,62 148,12 106,42" fill="${A.farbe}"/><polygon points="145,30 148,12 134,22" fill="${A.dunkel}"/><polygon points="136,52 140,28 116,44" fill="${A.innen}"/>`,
      schwanz: (A) => `<ellipse cx="164" cy="146" rx="20" ry="40" fill="${A.farbe}" transform="rotate(35 164 146)"/><ellipse cx="183" cy="118" rx="10" ry="13" fill="#fff" transform="rotate(35 183 118)"/>`,
      gesicht: (A) => `<path d="M56 92 Q70 126 100 124 Q130 126 144 92 Q124 104 100 100 Q76 104 56 92 Z" fill="${A.bauch}"/>`,
    },
    panda: {
      name: "Panda", farbe: "#f6f6f4", bauch: "#ffffff", dunkel: "#2f2f2f", innen: "#2f2f2f", arme: "#2f2f2f", flecken: true,
      ohren: (A) => `<circle cx="62" cy="46" r="16" fill="${A.dunkel}"/><circle cx="138" cy="46" r="16" fill="${A.dunkel}"/>`,
      schwanz: () => "",
      gesicht: (A) => `<ellipse cx="82" cy="86" rx="13" ry="17" fill="${A.dunkel}" transform="rotate(25 82 86)"/><ellipse cx="118" cy="86" rx="13" ry="17" fill="${A.dunkel}" transform="rotate(-25 118 86)"/>`,
    },
    hamster: {
      name: "Hamster", farbe: "#e7b36a", bauch: "#fff3df", dunkel: "#c98f44", innen: "#f6b8b0",
      ohren: (A) => `<circle cx="64" cy="48" r="13" fill="${A.farbe}"/><circle cx="64" cy="48" r="7" fill="${A.innen}"/><circle cx="136" cy="48" r="13" fill="${A.farbe}"/><circle cx="136" cy="48" r="7" fill="${A.innen}"/>`,
      schwanz: () => "",
      gesicht: (A) => `<ellipse cx="66" cy="104" rx="20" ry="17" fill="${A.bauch}"/><ellipse cx="134" cy="104" rx="20" ry="17" fill="${A.bauch}"/><ellipse cx="100" cy="108" rx="14" ry="11" fill="${A.bauch}"/>`,
    },
  };

  function augen(A, mood) {
    if (mood === "jubel" || mood === "mampf") return `<path d="M73 86 Q82 76 91 86 M109 86 Q118 76 127 86" stroke="${A.flecken ? "#fff" : "#2b2b2b"}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`;
    if (A.flecken) return `<circle cx="83" cy="86" r="7" fill="#fff"/><circle cx="117" cy="86" r="7" fill="#fff"/><circle cx="84" cy="87" r="4.5" fill="#222"/><circle cx="116" cy="87" r="4.5" fill="#222"/><circle cx="85.5" cy="85" r="1.6" fill="#fff"/><circle cx="117.5" cy="85" r="1.6" fill="#fff"/>`;
    return `<ellipse class="auge" cx="82" cy="86" rx="7" ry="9" fill="#2b2b2b"/><ellipse class="auge" cx="118" cy="86" rx="7" ry="9" fill="#2b2b2b"/><circle cx="84.5" cy="82.5" r="2.6" fill="#fff"/><circle cx="120.5" cy="82.5" r="2.6" fill="#fff"/>`;
  }
  function mund(mood) {
    if (mood === "mampf") return `<ellipse class="kau" cx="100" cy="112" rx="8" ry="6" fill="#8a3b3b"/>`;
    if (mood === "jubel") return `<path d="M88 106 Q100 124 112 106 Z" fill="#8a3b3b"/><path d="M94 114 Q100 120 106 114" fill="#f28b8b"/>`;
    return `<path d="M90 106 Q95 113 100 107 Q105 113 110 106" stroke="#5a3a2a" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  }
  const ZUBEHOER = {
    halstuch: `<path d="M68 124 Q100 140 132 124 L124 136 Q100 150 76 136 Z" fill="#e63946"/><path d="M92 136 L100 160 L110 136 Z" fill="#c92f3b"/><circle cx="90" cy="132" r="2.5" fill="#fff"/><circle cx="110" cy="132" r="2.5" fill="#fff"/>`,
    brille: `<circle cx="82" cy="86" r="14" fill="#cfe8ff" fill-opacity=".25" stroke="#333" stroke-width="3.5"/><circle cx="118" cy="86" r="14" fill="#cfe8ff" fill-opacity=".25" stroke="#333" stroke-width="3.5"/><path d="M96 85 Q100 81 104 85" stroke="#333" stroke-width="3.5" fill="none"/>`,
    muetze: `<path d="M58 60 Q60 22 100 20 Q140 22 142 60 Z" fill="#457b9d"/><path d="M100 56 Q140 50 166 62 Q140 70 100 64 Z" fill="#2f5d7c"/><circle cx="100" cy="20" r="6" fill="#f2c94c"/>`,
    schleife: `<g transform="translate(134 44) rotate(20)"><polygon points="0,0 -18,-11 -18,11" fill="#e84a7a"/><polygon points="0,0 18,-11 18,11" fill="#e84a7a"/><circle r="5" fill="#c2185b"/></g>`,
    blume: `<g transform="translate(62 48)"><circle cx="0" cy="-9" r="6.5" fill="#fff"/><circle cx="8.5" cy="-3" r="6.5" fill="#fff"/><circle cx="5.5" cy="7.5" r="6.5" fill="#fff"/><circle cx="-5.5" cy="7.5" r="6.5" fill="#fff"/><circle cx="-8.5" cy="-3" r="6.5" fill="#fff"/><circle r="5" fill="#f2c94c"/></g>`,
    halsband: `<path d="M66 121 Q100 137 134 121 L133 129 Q100 146 67 129 Z" fill="#2a6fdb" stroke="#1d4f9e" stroke-width="1.5"/><circle cx="100" cy="141" r="5.5" fill="#f2c94c" stroke="#c9a227" stroke-width="1.5"/>`,
    // Oberteile über Körper und Vorderbeinen
    pulli: `<path d="M63 126 Q100 112 137 126 L139 166 Q100 178 61 166 Z" fill="#7b6cff"/><path d="M62 140 Q100 152 138 140 M61 154 Q100 166 139 154" stroke="#ffd166" stroke-width="6" fill="none"/><rect x="74" y="132" width="24" height="30" rx="9" fill="#7b6cff"/><rect x="102" y="132" width="24" height="30" rx="9" fill="#7b6cff"/><path d="M74 150 L98 150 M102 150 L126 150" stroke="#ffd166" stroke-width="5"/><path d="M70 124 Q100 136 130 124" stroke="#5a4be0" stroke-width="7" fill="none" stroke-linecap="round"/>`,
    hoodie: `<path d="M66 118 Q100 98 134 118 Q118 130 100 130 Q82 130 66 118 Z" fill="#e0559a"/><path d="M62 126 Q100 114 138 126 L140 168 Q100 180 60 168 Z" fill="#ff7eb6"/><rect x="74" y="132" width="24" height="30" rx="9" fill="#ff7eb6"/><rect x="102" y="132" width="24" height="30" rx="9" fill="#ff7eb6"/><path d="M80 150 L120 150 L116 166 L84 166 Z" fill="#e0559a"/><path d="M92 128 L90 146 M108 128 L110 146" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/><circle cx="90" cy="147" r="2.6" fill="#fff"/><circle cx="110" cy="147" r="2.6" fill="#fff"/>`,
    regenmantel: `<path d="M60 124 Q100 112 140 124 L144 174 Q100 186 56 174 Z" fill="#ffd23f"/><rect x="73" y="132" width="25" height="32" rx="9" fill="#ffd23f"/><rect x="102" y="132" width="25" height="32" rx="9" fill="#ffd23f"/><path d="M76 120 L100 134 L124 120" stroke="#e0b100" stroke-width="7" fill="none" stroke-linejoin="round"/><line x1="100" y1="134" x2="100" y2="178" stroke="#e0b100" stroke-width="2.5"/><circle cx="106" cy="146" r="3" fill="#1d4f9e"/><circle cx="106" cy="160" r="3" fill="#1d4f9e"/>`,
    pfotenschuhe: [[50, 190], [150, 190], [85, 191], [115, 191]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="16" ry="9" fill="#e63946"/><path d="M${x - 15} ${y + 4} Q${x} ${y + 11} ${x + 15} ${y + 4}" stroke="#fff" stroke-width="3" fill="none"/><rect x="${x - 11}" y="${y - 12}" width="22" height="8" rx="3" fill="#e63946"/>`).join(""),
    // Am Hals
    fliege: `<g transform="translate(100 130)"><polygon points="0,0 -17,-10 -17,10" fill="#1d3557"/><polygon points="0,0 17,-10 17,10" fill="#1d3557"/><circle r="5" fill="#457b9d"/><circle cx="-10" cy="-2" r="1.6" fill="#a8dadc"/><circle cx="10" cy="2" r="1.6" fill="#a8dadc"/></g>`,
    medaille: `<path d="M86 122 L96 150 L104 150 L114 122 L106 122 L100 140 L94 122 Z" fill="#2a6fdb"/><circle cx="100" cy="158" r="12" fill="#f2c94c" stroke="#c9a227" stroke-width="2.5"/><path d="M100 151 l2.4 5 5.4 .6 -4 3.6 1.2 5.3 -5 -2.8 -5 2.8 1.2 -5.3 -4 -3.6 5.4 -.6 Z" fill="#fff6c2"/>`,
    // Augen und Ohren
    sonnenbrille: `<path d="M66 78 Q82 72 96 78 Q96 96 82 96 Q68 96 66 78 Z M104 78 Q118 72 134 78 Q132 96 118 96 Q104 96 104 78 Z" fill="#1b1b2f" stroke="#ff5fa2" stroke-width="2.5"/><path d="M96 80 Q100 76 104 80" stroke="#ff5fa2" stroke-width="3" fill="none"/><path d="M72 81 L80 79" stroke="#fff" stroke-width="2" opacity=".6"/><path d="M110 81 L118 79" stroke="#fff" stroke-width="2" opacity=".6"/>`,
    kopfhoerer: `<path d="M50 78 Q50 18 100 18 Q150 18 150 78" stroke="#2b2550" stroke-width="8" fill="none" stroke-linecap="round"/><rect x="38" y="64" width="22" height="34" rx="10" fill="#5fddbe" stroke="#2b2550" stroke-width="3"/><rect x="140" y="64" width="22" height="34" rx="10" fill="#5fddbe" stroke="#2b2550" stroke-width="3"/>`,
    // Auf dem Kopf
    partyhut: `<g transform="rotate(-10 100 40)"><path d="M80 42 L100 -6 L120 42 Z" fill="#5fddbe"/><path d="M86 28 L114 28 M92 14 L108 14" stroke="#ff5fa2" stroke-width="5"/><circle cx="100" cy="-6" r="7" fill="#ffd166"/><path d="M78 42 Q100 50 122 42" stroke="#2b2550" stroke-width="2" fill="none"/></g>`,
    weihnachtsmuetze: `<path d="M62 50 Q66 10 104 8 Q140 10 150 36 Q160 58 168 62" stroke="none" fill="#d62828"/><path d="M62 50 Q66 10 104 8 Q138 12 146 40 L140 50 Z" fill="#d62828"/><path d="M146 40 Q160 56 166 64" stroke="#d62828" stroke-width="10" stroke-linecap="round" fill="none"/><circle cx="168" cy="66" r="9" fill="#fff"/><rect x="56" y="44" width="92" height="14" rx="7" fill="#fff"/>`,
    doktorhut: `<g transform="rotate(-5 100 36)"><path d="M72 34 L128 34 L126 52 Q100 60 74 52 Z" fill="#2b2550"/><path d="M100 4 L152 26 L100 48 L48 26 Z" fill="#3d3478" stroke="#1d1940" stroke-width="2.5" stroke-linejoin="round"/><circle cx="100" cy="26" r="3.5" fill="#f2c94c"/><path d="M100 26 L140 34 L140 54" stroke="#f2c94c" stroke-width="3" fill="none"/><path d="M135 52 L145 52 L147 68 L133 68 Z" fill="#f2c94c"/></g>`,
    krone: `<path d="M74 34 L78 10 L90 26 L100 6 L110 26 L122 10 L126 34 Z" fill="#f2c94c" stroke="#d4a017" stroke-width="2"/><circle cx="100" cy="24" r="3.5" fill="#e63946"/>`,
  };
  // Reihenfolge beim Zeichnen: Halstuch unten, Krone ganz oben
  const ZUBEHOER_REIHE = ["pfotenschuhe", "pulli", "hoodie", "regenmantel", "halsband", "halstuch", "fliege", "medaille", "brille", "sonnenbrille", "kopfhoerer", "muetze", "weihnachtsmuetze", "partyhut", "schleife", "blume", "krone", "doktorhut"];
  const GROESSE = [0.78, 0.88, 1, 1];

  function tierSvg(art, o) {
    o = o || {};
    const A = ARTEN[art] || ARTEN.katze;
    const mood = o.mood || "froh";
    const st = Math.max(0, Math.min(3, o.stufe || 0));
    const sc = GROESSE[st];
    let s = "";
    if (A.zeichne) s = A.zeichne(A, mood);
    else {
    s += A.schwanz(A);
    s += `<ellipse cx="100" cy="150" rx="50" ry="40" fill="${A.farbe}"/><ellipse cx="100" cy="158" rx="31" ry="27" fill="${A.bauch}"/>`;
    s += `<ellipse cx="78" cy="187" rx="16" ry="9" fill="${A.dunkel}"/><ellipse cx="122" cy="187" rx="16" ry="9" fill="${A.dunkel}"/>`;
    s += A.ohren(A);
    s += `<circle cx="100" cy="84" r="46" fill="${A.farbe}"/>`;
    s += A.gesicht(A);
    if (A.ohrenVorne) s += A.ohrenVorne(A);
    s += `<ellipse cx="68" cy="104" rx="8" ry="5" fill="#f4a0a0" opacity=".55"/><ellipse cx="132" cy="104" rx="8" ry="5" fill="#f4a0a0" opacity=".55"/>`;
    s += augen(A, mood);
    s += `<ellipse cx="100" cy="99" rx="${A.nase || 6}" ry="${(A.nase || 6) * 0.7}" fill="#4a2e22"/>`;
    s += mund(mood);
    const arm = A.arme || A.farbe;
    s += `<ellipse cx="70" cy="146" rx="11" ry="16" fill="${arm}" transform="rotate(24 70 146)"/><ellipse cx="130" cy="146" rx="11" ry="16" fill="${arm}" transform="rotate(-24 130 146)"/>`;
    }
    for (const z of ZUBEHOER_REIHE) if ((o.traegt || []).includes(z)) s += ZUBEHOER[z];
    if (st === 3) s += `<g class="glanz"><path d="M26 60 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4 Z" fill="#f2c94c"/><path d="M172 40 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 l7 -3 Z" fill="#f2c94c"/></g>`;
    const g = `<g transform="translate(100 196) scale(${sc}) translate(-100 -196)">${s}</g>`;
    if (o.nurInhalt) return g;
    return `<svg class="tier-svg${o.klasse ? " " + o.klasse : ""}" viewBox="0 0 200 200" role="img" aria-label="${A.name}">${g}</svg>`;
  }

  // Hundefreunde: ein gemeinsamer Bauplan, die Rasse ergibt sich aus Farben, Ohren, Maske, Flecken und Größe
  function freundSvg(f, o) {
    o = o || {};
    const L0 = f.look, mood = o.mood || "froh", fell = L0.fell, hell = L0.hell, dunkel = L0.dunkel;
    let s = "";
    const lang = L0.lang ? 22 : 0;
    // Schwanz und Körper
    s += `<path d="M${140 + lang} 172 Q${182 + lang} 172 ${176 + lang} 140" stroke="${fell}" stroke-width="12" fill="none" stroke-linecap="round"/>`;
    s += `<ellipse cx="${100 + lang / 2}" cy="${156}" rx="${46 + lang}" ry="${L0.lang ? 30 : 38}" fill="${fell}"/>`;
    if (L0.sattel) s += `<ellipse cx="${108 + lang / 2}" cy="146" rx="${34 + lang / 2}" ry="22" fill="${L0.sattel}"/>`;
    if (L0.bauchWeiss || L0.flecken) s += `<ellipse cx="100" cy="164" rx="26" ry="${L0.lang ? 18 : 25}" fill="${hell}"/>`;
    if (L0.flecken) s += [[70, 146], [128, 140], [112, 170], [80, 172], [140, 162], [96, 136]].map(([x, y], i) => `<ellipse cx="${x + lang / 2}" cy="${y}" rx="${4 + (i % 3)}" ry="${3.5 + (i % 2)}" fill="${dunkel}"/>`).join("");
    if (L0.locken) s += [[66, 150], [80, 136], [100, 132], [120, 136], [134, 150], [136, 170], [64, 170]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="13" fill="${fell}" stroke="${dunkel}" stroke-width="1.5"/>`).join("");
    s += `<ellipse cx="80" cy="188" rx="15" ry="8" fill="${L0.bauchWeiss || L0.flecken ? hell : dunkel}"/><ellipse cx="120" cy="188" rx="15" ry="8" fill="${L0.bauchWeiss || L0.flecken ? hell : dunkel}"/>`;
    // Ohren hinter dem Kopf
    const O = L0.ohren;
    if (O === "spitz") s += `<polygon points="58,64 54,14 94,44" fill="${fell}"/><polygon points="64,56 61,28 84,46" fill="${L0.maske === "husky" ? "#f4f4f4" : "#f6b8c4"}"/><polygon points="142,64 146,14 106,44" fill="${fell}"/><polygon points="136,56 139,28 116,46" fill="${L0.maske === "husky" ? "#f4f4f4" : "#f6b8c4"}"/>`;
    if (O === "riesig") s += `<polygon points="60,66 30,8 92,44" fill="${fell}"/><polygon points="64,58 42,22 84,46" fill="#f6b8c4"/><polygon points="140,66 170,8 108,44" fill="${fell}"/><polygon points="136,58 158,22 116,46" fill="#f6b8c4"/>`;
    // Kopf
    s += `<circle cx="100" cy="84" r="46" fill="${fell}"/>`;
    if (L0.locken) s += [[70, 50], [100, 40], [130, 50]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="16" fill="${fell}" stroke="${dunkel}" stroke-width="1.5"/>`).join("");
    if (L0.maske === "husky") s += `<path d="M58 86 Q62 124 100 128 Q138 124 142 86 Q122 98 112 80 L100 66 L88 80 Q78 98 58 86 Z" fill="#f4f4f4"/>`;
    if (L0.blesse) s += `<path d="M94 40 Q100 36 106 40 L110 92 L90 92 Z" fill="${hell}"/>`;
    if (L0.backen) s += `<circle cx="70" cy="100" r="10" fill="${L0.backen}"/><circle cx="130" cy="100" r="10" fill="${L0.backen}"/>`;
    // Schnauze
    const maske = L0.maske && L0.maske !== "husky" ? L0.maske : null;
    s += `<ellipse cx="100" cy="106" rx="${maske ? 22 : 24}" ry="${maske ? 16 : 19}" fill="${maske || hell}"/>`;
    if (L0.flecken) s += `<circle cx="76" cy="70" r="5" fill="${dunkel}"/><circle cx="126" cy="64" r="4" fill="${dunkel}"/>`;
    // Augen
    const auge = L0.augen || "#2b2b2b";
    if (mood === "jubel" || mood === "mampf") s += `<path d="M73 84 Q82 75 91 84 M109 84 Q118 75 127 84" stroke="#2b2b2b" stroke-width="4.5" fill="none" stroke-linecap="round"/>`;
    else s += `<ellipse cx="82" cy="84" rx="7.5" ry="8.5" fill="${auge}"/><ellipse cx="118" cy="84" rx="7.5" ry="8.5" fill="${auge}"/><circle cx="82" cy="85" r="4" fill="#111"/><circle cx="118" cy="85" r="4" fill="#111"/><circle cx="84.5" cy="81.5" r="2.3" fill="#fff"/><circle cx="120.5" cy="81.5" r="2.3" fill="#fff"/>`;
    s += `<path d="M90 97 Q100 91 110 97 Q110 105 100 107 Q90 105 90 97 Z" fill="#231a17"/>`;
    s += mood === "jubel" ? `<path d="M88 110 Q100 126 112 110 Z" fill="#8a3b3b"/><path d="M95 116 Q100 124 105 116 Z" fill="#f28b8b"/>` : `<path d="M100 107 L100 112 M100 112 Q94 117 89 113 M100 112 Q106 117 111 113" stroke="#3a1f14" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
    // Ohren vor dem Kopf
    if (O === "haengend") s += `<path d="M62 50 Q42 56 40 84 Q40 108 54 114 Q64 106 68 86 Q72 62 62 50 Z" fill="${dunkel === "#222222" ? fell : dunkel}"/><path d="M138 50 Q158 56 160 84 Q160 108 146 114 Q136 106 132 86 Q128 62 138 50 Z" fill="${dunkel === "#222222" ? fell : dunkel}"/>` + (L0.flecken ? `<circle cx="52" cy="92" r="5" fill="${dunkel}"/><circle cx="150" cy="80" r="4" fill="${dunkel}"/>` : "");
    if (O === "lang") s += `<path d="M62 52 Q40 58 40 96 Q42 128 56 130 Q68 120 70 92 Q72 64 62 52 Z" fill="${dunkel}"/><path d="M138 52 Q160 58 160 96 Q158 128 144 130 Q132 120 130 92 Q128 64 138 52 Z" fill="${dunkel}"/>`;
    if (O === "kipp") s += `<path d="M58 52 Q50 32 72 34 Q84 40 80 54 Q70 62 58 52 Z" fill="${dunkel}"/><path d="M142 52 Q150 32 128 34 Q116 40 120 54 Q130 62 142 52 Z" fill="${dunkel}"/>`;
    if (O === "locken") s += [[52, 78], [50, 98], [54, 116], [148, 78], [150, 98], [146, 116]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11" fill="${fell}" stroke="${dunkel}" stroke-width="1.5"/>`).join("");
    if (o.nurInhalt) return s;
    return `<svg class="tier-svg freund-svg${o.klasse ? " " + o.klasse : ""}" viewBox="0 0 200 200" role="img" aria-label="${f.rasse}">${s}</svg>`;
  }

  // Das Zimmer: Gegenstände erscheinen, sobald sie gekauft sind
  const ZIMMER = {
    lichter: `<path d="M0 14 Q50 40 100 16 Q150 40 200 16 Q250 40 300 16 Q350 40 400 14" stroke="#6d5d4b" stroke-width="2" fill="none"/>` + [[25, 26, "#f94144"], [75, 30, "#f9c74f"], [125, 26, "#90be6d"], [175, 30, "#577590"], [225, 26, "#f3722c"], [275, 30, "#f9c74f"], [325, 26, "#43aa8b"], [375, 28, "#f94144"]].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="5" fill="${c}"/>`).join(""),
    bild: `<rect x="262" y="42" width="78" height="56" rx="4" fill="#8d6e63"/><rect x="268" y="48" width="66" height="44" fill="#bde0fe"/><path d="M268 92 L290 64 L304 80 L314 70 L334 92 Z" fill="#6a994e"/><circle cx="322" cy="58" r="6" fill="#ffd166"/>`,
    regal: `<rect x="160" y="70" width="80" height="6" fill="#a1887f"/><rect x="160" y="110" width="80" height="6" fill="#a1887f"/>` + [[164, "#e76f51", 32], [174, "#2a9d8f", 28], [183, "#e9c46a", 34], [194, "#264653", 30], [205, "#f4a261", 26]].map(([x, c, h]) => `<rect x="${x}" y="${70 - h}" width="9" height="${h}" fill="${c}"/>`).join("") + `<circle cx="224" cy="100" r="9" fill="#90be6d"/><rect x="218" y="100" width="12" height="10" fill="#bc6c25"/>`,
    teppich: `<ellipse cx="200" cy="230" rx="130" ry="22" fill="#b39ddb"/><ellipse cx="200" cy="230" rx="108" ry="15" fill="none" stroke="#9575cd" stroke-width="3" stroke-dasharray="8 6"/>`,
    kissen: `<ellipse cx="200" cy="226" rx="74" ry="17" fill="#f48fb1"/><ellipse cx="200" cy="221" rx="62" ry="10" fill="#f8bbd0"/>`,
    pflanze: `<path d="M22 196 L58 196 L52 232 L28 232 Z" fill="#c1693c"/><path d="M40 196 Q20 160 30 140 Q44 166 40 196 M40 196 Q56 158 70 150 Q62 178 40 196 M40 196 Q40 160 46 128 Q54 164 40 196" fill="#4f9d69"/>`,
    lampe: `<line x1="368" y1="120" x2="368" y2="232" stroke="#6d5d4b" stroke-width="5"/><ellipse cx="368" cy="234" rx="16" ry="5" fill="#6d5d4b"/><path d="M346 120 L390 120 L380 92 L356 92 Z" fill="#ffd166"/><ellipse class="lampenlicht" cx="368" cy="150" rx="40" ry="60" fill="#fff3b0" opacity=".25"/>`,
    bastel: `<rect x="70" y="196" width="66" height="7" rx="2" fill="#a1887f"/><rect x="74" y="203" width="5" height="32" fill="#8d6e63"/><rect x="127" y="203" width="5" height="32" fill="#8d6e63"/><circle cx="82" cy="190" r="6" fill="#f4a261"/><circle cx="82" cy="190" r="2.2" fill="#a1887f"/><path d="M93 196 L109 196 L101 182 Z" fill="#f9c74f"/><circle cx="101" cy="191" r="1.8" fill="#e63946"/><circle cx="98" cy="194" r="1.5" fill="#e63946"/><rect x="114" y="187" width="15" height="9" rx="4" fill="#90be6d"/><rect x="114" y="187" width="15" height="3" rx="1.5" fill="#f8bbd0"/>`,
    decke: `<path d="M100 222 Q200 206 300 222 L310 252 Q200 266 90 252 Z" fill="#6f9fc0"/><path d="M130 216 L122 258 M170 211 L166 262 M210 210 L212 263 M250 212 L256 262 M286 218 L296 256" stroke="#a9c9de" stroke-width="5" opacity=".7"/><path d="M96 236 Q200 222 304 236" stroke="#a9c9de" stroke-width="5" fill="none" opacity=".7"/>`,
    korb: `<ellipse cx="200" cy="216" rx="90" ry="18" fill="#7a4a22"/><ellipse cx="200" cy="222" rx="80" ry="14" fill="#efd3a8"/>`,
    leine: `<rect x="141" y="40" width="10" height="6" rx="2" fill="#6d5d4b"/><path d="M146 46 Q132 78 146 110" stroke="#c0392b" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M146 46 Q160 78 146 110" stroke="#c0392b" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="142" y="108" width="8" height="10" rx="2" fill="#b0b0b0"/>`,
    vorhang: `<rect x="22" y="26" width="120" height="6" rx="3" fill="#8d6e63"/><path d="M26 30 Q22 70 30 116 Q42 112 48 116 Q44 70 54 30 Z" fill="#b39ddb"/><path d="M138 30 Q142 70 134 116 Q122 112 116 116 Q120 70 110 30 Z" fill="#b39ddb"/><path d="M34 40 Q32 76 38 110 M128 40 Q130 76 126 110" stroke="#9575cd" stroke-width="2" fill="none"/>`,
    fotowand: `<path d="M260 108 Q302 120 344 108" stroke="#6d5d4b" stroke-width="1.5" fill="none"/>` + [[266, 110, -6, "#f4a261"], [290, 114, 4, "#5fddbe"], [314, 114, -3, "#ff8fb1"]].map(([x, y, r, c]) => `<g transform="rotate(${r} ${x + 11} ${y + 12})"><rect x="${x}" y="${y}" width="22" height="25" fill="#fff" stroke="#ddd"/><rect x="${x + 3}" y="${y + 3}" width="16" height="14" fill="${c}"/><circle cx="${x + 11}" cy="${y + 10}" r="4" fill="#fff" opacity=".7"/></g><circle cx="${x + 11}" cy="${y + 1}" r="2" fill="#e63946"/>`).join(""),
    leckerliglas: `<rect x="28" y="130" width="102" height="6" rx="2" fill="#a1887f"/><rect x="38" y="106" width="24" height="24" rx="5" fill="#d6f1ff" fill-opacity=".8" stroke="#8ab6d6" stroke-width="2"/><rect x="36" y="102" width="28" height="6" rx="2" fill="#e63946"/><circle cx="45" cy="122" r="3" fill="#a0522d"/><circle cx="53" cy="118" r="3" fill="#a0522d"/><circle cx="50" cy="125" r="3" fill="#a0522d"/>`,
    pokal: `<rect x="28" y="130" width="102" height="6" rx="2" fill="#a1887f"/><path d="M96 104 L118 104 Q118 120 107 122 Q96 120 96 104 Z" fill="#f2c94c" stroke="#c9a227" stroke-width="1.5"/><path d="M96 108 Q90 108 92 114 Q94 118 98 116 M118 108 Q124 108 122 114 Q120 118 116 116" stroke="#c9a227" stroke-width="2" fill="none"/><rect x="104" y="122" width="6" height="4" fill="#c9a227"/><rect x="99" y="126" width="16" height="4" rx="1" fill="#8d6e63"/>`,
    tipi: `<path d="M330 112 L380 232 L282 232 Z" fill="#f4a261"/><path d="M330 112 L345 232 L315 232 Z" fill="#e76f51"/><path d="M330 112 L322 100 M330 112 L338 100 M330 112 L330 98" stroke="#8d6e63" stroke-width="3" stroke-linecap="round"/><path d="M300 190 L360 190" stroke="#fff" stroke-width="4" stroke-dasharray="6 6"/><path d="M322 232 Q330 206 338 232 Z" fill="#5d3a1a"/>`,
    sofa: `<rect x="100" y="128" width="200" height="56" rx="22" fill="#5fa8d3"/><rect x="94" y="160" width="212" height="40" rx="14" fill="#62b6cb"/><rect x="86" y="150" width="30" height="56" rx="13" fill="#4a90b8"/><rect x="284" y="150" width="30" height="56" rx="13" fill="#4a90b8"/><rect x="104" y="204" width="10" height="12" fill="#5d4037"/><rect x="286" y="204" width="10" height="12" fill="#5d4037"/><ellipse cx="140" cy="150" rx="22" ry="16" fill="#ffd166"/><ellipse cx="262" cy="150" rx="22" ry="16" fill="#ff8fb1"/>`,
    ball: `<circle cx="318" cy="232" r="14" fill="#ef476f"/><path d="M304 232 Q318 222 332 232 M318 218 L318 246" stroke="#fff" stroke-width="3" fill="none"/>`,
  };
  const ZIMMER_REIHE = ["lichter", "vorhang", "bild", "fotowand", "regal", "leckerliglas", "pokal", "leine", "teppich", "sofa", "tipi", "decke", "korb", "kissen", "pflanze", "bastel", "lampe"];
  const VORNE = {
    korb: `<path d="M110 222 Q200 244 290 222 L284 248 Q200 264 116 248 Z" fill="#a8692f"/><path d="M118 232 Q200 250 282 232 M120 241 Q200 258 280 241" stroke="#7a4a22" stroke-width="2" fill="none"/><path d="M140 232 L138 254 M170 238 L169 259 M200 240 L200 261 M230 238 L231 259 M260 232 L262 254" stroke="#7a4a22" stroke-width="1.6"/>`,
    napf: `<path d="M296 238 L322 238 L318 252 L300 252 Z" fill="#2e86c1"/><ellipse cx="309" cy="238" rx="13" ry="4" fill="#aed6f1"/><path d="M326 238 L352 238 L348 252 L330 252 Z" fill="#c0392b"/><ellipse cx="339" cy="238" rx="13" ry="4" fill="#8d5524"/><circle cx="335" cy="237" r="1.6" fill="#5d3a1a"/><circle cx="341" cy="238" r="1.6" fill="#5d3a1a"/><circle cx="338" cy="236" r="1.4" fill="#5d3a1a"/>`,
    ball: `<circle cx="262" cy="248" r="11" fill="#ef476f"/><path d="M251 248 Q262 240 273 248 M262 237 L262 259" stroke="#fff" stroke-width="2.5" fill="none"/>`,
    kauseil: `<path d="M88 248 Q110 236 132 248" stroke="#e9d8a6" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M92 246 L98 241 M104 242 L110 238 M116 241 L122 240 M126 244 L130 246" stroke="#c0392b" stroke-width="2.5"/><circle cx="88" cy="248" r="5.5" fill="#d4a373"/><circle cx="132" cy="248" r="5.5" fill="#d4a373"/>`,
    ente: `<ellipse cx="62" cy="248" rx="13" ry="8" fill="#f9d423"/><circle cx="70" cy="238" r="7" fill="#f9d423"/><path d="M76 238 L84 240 L76 242 Z" fill="#f39c12"/><circle cx="72" cy="236" r="1.4" fill="#222"/>`,
    frisbee: `<ellipse cx="170" cy="254" rx="19" ry="5.5" fill="#e74c3c"/><ellipse cx="170" cy="253" rx="11" ry="3" fill="none" stroke="#f5b7b1" stroke-width="2"/>`,
    kuscheltier: `<ellipse cx="280" cy="226" rx="11" ry="10" fill="#c9a07a"/><circle cx="280" cy="210" r="8" fill="#c9a07a"/><circle cx="273" cy="203" r="3.5" fill="#c9a07a"/><circle cx="287" cy="203" r="3.5" fill="#c9a07a"/><ellipse cx="280" cy="213" rx="3.5" ry="2.5" fill="#e8d5c0"/><circle cx="277" cy="208" r="1.2" fill="#222"/><circle cx="283" cy="208" r="1.2" fill="#222"/>`,
  };
  const VORNE_REIHE = ["korb", "kuscheltier", "napf", "kauseil", "ente", "frisbee", "ball"];

  function zimmerSvg(art, o) {
    o = o || {};
    const besitz = o.besitz || [];
    // Wand und Boden reichen über den Bildrand hinaus, damit das Zimmer auch in breiten Rahmen voll ist
    // Drei Räume: gleiche Möbelplätze, eigene Wand, eigener Boden, eigene Deko
    const R = { wohn: ["#fbe9d0", "#e3bc8c", "#d4a873"], spiel: ["#dff4e8", "#c9a273", "#b38a5c"], schlaf: ["#dfe3f6", "#b89a86", "#a3846f"] }[o.raum] || ["#fbe9d0", "#e3bc8c", "#d4a873"];
    let s = `<rect x="-800" y="-200" width="2000" height="396" fill="${R[0]}"/><rect x="-800" y="196" width="2000" height="300" fill="${R[1]}"/>`;
    s += [216, 236].map((y) => `<line x1="-800" y1="${y}" x2="1200" y2="${y}" stroke="${R[2]}" stroke-width="2"/>`).join("");
    if (o.raum === "spiel") s += [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => `<path d="M${150 + i * 25} 8 l12 0 l-6 14 z" fill="${["#ff6b6b", "#ffd93d", "#6bcB77", "#4d96ff"][i % 4]}"/>`).join("") + `<path d="M150 8 Q275 16 400 8" stroke="#8a6a50" stroke-width="1.5" fill="none"/>` + [[175, 70, "#ffd93d"], [300, 60, "#ff6b6b"], [240, 110, "#4d96ff"]].map(([x, y, c]) => `<path d="M${x} ${y - 9} l2.6 6 6.4 .6 -4.9 4.3 1.5 6.3 -5.6 -3.4 -5.6 3.4 1.5 -6.3 -4.9 -4.3 6.4 -.6z" fill="${c}" opacity=".75"/>`).join("");
    if (o.raum === "schlaf") s += `<g opacity=".55">${[[180, 40], [230, 85], [290, 30], [350, 90], [205, 140], [320, 150]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2" fill="#fff8c8"/>`).join("")}</g>`;
    s += `<rect x="34" y="34" width="96" height="76" rx="6" fill="#fff"/><rect x="40" y="40" width="84" height="64" fill="${o.raum === "schlaf" ? "#2a3566" : "#cde7f7"}"/>${o.raum === "schlaf" ? `<circle cx="104" cy="58" r="9" fill="#fff4c2"/><circle cx="108" cy="55" r="8" fill="#2a3566"/><circle cx="58" cy="52" r="1.6" fill="#fff"/><circle cx="70" cy="88" r="1.3" fill="#fff"/>` : ""}<line x1="82" y1="40" x2="82" y2="104" stroke="#fff" stroke-width="5"/><line x1="40" y1="72" x2="124" y2="72" stroke="#fff" stroke-width="5"/>`;
    for (const z of ZIMMER_REIHE) if (besitz.includes(z)) s += ZIMMER[z];
    const tier = tierSvg(art, { mood: o.mood, stufe: o.stufe, traegt: o.traegt, nurInhalt: true });
    s += `<g class="tier-lauf"><g class="tier-im-zimmer" transform="translate(115 66) scale(0.85)">${tier}</g></g>`;
    if (o.besuch) s += `<g class="freund-im-zimmer" transform="translate(${o.besuch.look.gross ? -14 : -4} ${o.besuch.look.gross ? 112 : 126}) scale(${0.55 * (o.besuch.look.gross || o.besuch.look.klein || 1)})">${freundSvg(o.besuch, { nurInhalt: true, mood: o.mood })}</g>`;
    for (const z of VORNE_REIHE) if (besitz.includes(z)) s += VORNE[z];
    return `<svg class="zimmer-svg" viewBox="0 0 400 260" role="img" aria-label="Zimmer">${s}</svg>`;
  }

  // Bilder für den Laden: Zimmersachen als Ausschnitt ihrer Zeichnung, Futter eigens gezeichnet
  const AUSSCHNITT = { lichter: "0 6 400 40", vorhang: "18 22 128 98", bild: "258 38 86 64", fotowand: "256 102 92 42", leckerliglas: "26 98 42 40", pokal: "86 98 40 40", teppich: "66 204 268 50", pflanze: "16 124 60 112", lampe: "338 86 62 152", tipi: "278 94 106 140", sofa: "82 122 236 98", korb: "104 196 192 70", decke: "88 202 226 66", napf: "292 228 64 28", ball: "248 234 28 28", kauseil: "80 232 60 26", ente: "46 228 42 30", frisbee: "148 244 44 16", kuscheltier: "264 196 32 40", leine: "126 36 40 86" };
  const FUTTER = {
    wasser: `<path d="M5 20 L35 20 L31 33 L9 33 Z" fill="#2e86c1"/><ellipse cx="20" cy="20" rx="15" ry="4.5" fill="#aed6f1"/><path d="M20 5 Q26 13 20 16 Q14 13 20 5 Z" fill="#5dade2"/>`,
    futter: `<path d="M5 22 L35 22 L31 34 L9 34 Z" fill="#c0392b"/><ellipse cx="20" cy="22" rx="15" ry="4.5" fill="#8d5524"/>` + [[13, 19], [18, 17], [23, 19], [27, 18], [16, 21], [22, 21]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#a0522d" stroke="#5d3a1a" stroke-width=".8"/>`).join(""),
    leckerli: `<rect x="8" y="14" width="24" height="12" rx="6" fill="#a0522d" transform="rotate(-20 20 20)"/><path d="M12 22 L28 16" stroke="#d98c5f" stroke-width="2" transform="rotate(0)"/>`,
    hundekeks: `<path d="M9 14 a4 4 0 1 1 5 -4 L26 10 a4 4 0 1 1 5 4 a4 4 0 1 1 -5 4 L14 18 a4 4 0 1 1 -5 -4 Z" fill="#deb887" stroke="#a0784d" stroke-width="1.2" transform="translate(0 8)"/><circle cx="16" cy="22" r="1" fill="#a0784d"/><circle cx="21" cy="21" r="1" fill="#a0784d"/><circle cx="25" cy="23" r="1" fill="#a0784d"/>`,
    kauknochen: `<g transform="rotate(-25 20 20)"><rect x="10" y="17" width="20" height="6" fill="#fbf6ea" stroke="#c9b99a" stroke-width="1"/><circle cx="9" cy="16" r="4.5" fill="#fbf6ea" stroke="#c9b99a"/><circle cx="9" cy="24" r="4.5" fill="#fbf6ea" stroke="#c9b99a"/><circle cx="31" cy="16" r="4.5" fill="#fbf6ea" stroke="#c9b99a"/><circle cx="31" cy="24" r="4.5" fill="#fbf6ea" stroke="#c9b99a"/><rect x="10" y="17.5" width="20" height="5" fill="#fbf6ea"/></g>`,
    kaustange: `<g transform="rotate(-35 20 20)"><rect x="6" y="16" width="28" height="8" rx="4" fill="#b5651d"/><path d="M10 16 L14 24 M16 16 L20 24 M22 16 L26 24 M28 16 L31 22" stroke="#7b3f00" stroke-width="1.6"/></g>`,
  };
  const KLEIDUNG_AUSSCHNITT = { halsband: "60 114 80 36", schleife: "112 28 44 36", blume: "48 34 30 30", halstuch: "62 116 76 48", brille: "64 68 72 34", muetze: "54 14 116 52", fliege: "80 116 40 28", partyhut: "72 -14 60 66", sonnenbrille: "62 68 76 32", weihnachtsmuetze: "52 4 126 72", pulli: "58 108 84 74", kopfhoerer: "34 12 132 90", regenmantel: "54 110 92 78", hoodie: "58 96 84 86", pfotenschuhe: "32 176 136 26", krone: "70 2 60 36", doktorhut: "42 0 114 74", medaille: "82 118 36 54" };
  function ladenIcon(id) {
    if (FUTTER[id]) return `<svg class="laden-bild" viewBox="0 0 40 40" aria-hidden="true">${FUTTER[id]}</svg>`;
    if (KLEIDUNG_AUSSCHNITT[id]) return `<svg class="laden-bild" viewBox="${KLEIDUNG_AUSSCHNITT[id]}" aria-hidden="true">${ZUBEHOER[id]}</svg>`;
    if (AUSSCHNITT[id]) return `<svg class="laden-bild" viewBox="${AUSSCHNITT[id]}" aria-hidden="true">${ZIMMER[id] || ""}${VORNE[id] || ""}</svg>`;
    return "";
  }
  // Goldene Münze (statt Emoji, das ältere iPads nicht kennen)
  const muenze = () => `<svg class="muenze" viewBox="0 0 24 24" aria-hidden="true"><defs><radialGradient id="ln-gold" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#fff6c2"/><stop offset=".45" stop-color="#f6c744"/><stop offset="1" stop-color="#c98b0b"/></radialGradient></defs><circle cx="12" cy="12" r="11" fill="url(#ln-gold)" stroke="#a87405" stroke-width="1.2"/><circle cx="12" cy="12" r="7.6" fill="none" stroke="#d9a21b" stroke-width="1.2"/><g fill="#b07c08"><ellipse cx="12" cy="14.2" rx="3" ry="2.4"/><circle cx="8.6" cy="10.6" r="1.3"/><circle cx="10.8" cy="8.9" r="1.3"/><circle cx="13.2" cy="8.9" r="1.3"/><circle cx="15.4" cy="10.6" r="1.3"/></g></svg>`;

  root.LN_TIER = { ARTEN, tierSvg, zimmerSvg, freundSvg, ladenIcon, muenze, ZUBEHOER: Object.keys(ZUBEHOER), ZIMMER: Object.keys(ZIMMER).concat(Object.keys(VORNE).filter((k) => !ZIMMER[k])) };
})(typeof window !== "undefined" ? window : globalThis);
