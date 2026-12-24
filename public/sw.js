// Offline-Modus: mit Internet immer die neueste Version laden, ohne Internet aus dem Speicher.
// CACHE muss zur Versionsnummer in version.js passen (tools/test-version.mjs prüft das).
const CACHE = "lernnest-v24";
const FILES = ["./", "index.html", "style.css", "kart.css", "version.js", "kart-strecken.js", "kart.js", "kart-bild.js", "logic.js", "figuren.js", "camp.js", "gradkarte.js", "orientierung.js", "inhalte-bio.js", "inhalte-bio-arbeit.js", "inhalte-englisch.js", "inhalte-mathe.js", "weltkarte.js", "europakarte.js", "karte.js", "inhalte-erdkunde.js", "inhalte-erdkunde-arbeit.js", "inhalte-merkliste.js", "begleiter.js", "spiele.js", "tauchen.js", "app.js", "finn/index.html", "fonts/sora.woff2", "manifest.webmanifest", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((names) => Promise.all(names.filter((n) => n !== CACHE).map((n) => caches.delete(n))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    try {
      // höchstens 4 Sekunden auf das Netz warten, dann den Speicher nehmen
      const langsam = new Promise((_, nein) => setTimeout(() => nein(new Error("langsam")), 4000));
      const r = await Promise.race([fetch(e.request, { cache: "no-cache" }), langsam]);
      if (r && r.ok) c.put(e.request, r.clone());
      return r;
    } catch (err) {
      const hit = await c.match(e.request, { ignoreSearch: true });
      if (hit) return hit;
      throw err;
    }
  })());
});
