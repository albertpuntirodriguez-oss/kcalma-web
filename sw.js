// Fa que Kcalma funcioni sense connexió: guarda els fitxers de l'app.
const CACHE = 'kcalma-v118';
const BASE = ['./', 'index.html', 'style.css', 'kc-textos.js', 'kc-nucli.js', 'kc-ui.js', 'kc-principal.js', 'kc-menjar.js', 'kc-compra.js', 'kc-exercici.js', 'kc-perfil.js', 'kc-nuvol.js', 'kc-config.js', 'foods.json', 'recipes.json', 'servings.json', 'exinfo.json', 'zxing.min.js',
  'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
const BODY = ['m', 'f'].flatMap(g => [1, 2, 3, 4, 5, 6, 7, 8].map(i => `body-${g}${i}.png`));
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(async c => {
    await c.addAll(BASE);                                   // l'app: obligatori
    // fotos dels exercicis i siluetes: es guarden totes perquè es vegin sense connexió (si alguna falla, no passa res)
    let info = {}; try { info = await (await fetch('exinfo.json')).json(); } catch (e) {}
    const imgs = Object.keys(info).filter(k => info[k].i || info[k].s).flatMap(k => { const e = info[k].i ? 'jpg' : 'svg'; return [`ex-${k}-0.${e}`, `ex-${k}-1.${e}`]; });
    await Promise.allSettled(BODY.concat(imgs).map(u => c.add(u)));
  }).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  // Primer la xarxa (per tenir sempre l'última versió); si no hi ha connexió, la còpia guardada.
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => {
    const copy = r.clone();
    caches.open(CACHE).then(c => c.put(e.request, copy));
    return r;
  }).catch(() => caches.match(e.request).then(m => m || caches.match('index.html'))));
});
