// Fresh files when online, saved copies when offline or on a slow connection.
const CACHE = 'mpl-3', FONT = 'https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&display=swap';
const FILES = ['./', 'index.html', 'style.css', 'content.js', 'fees.js', 'future.js', 'writing.js', 'write.js', 'logic.js', 'app.js', 'manifest.webmanifest', 'icon-180.png', 'icon-512.png'];
async function fonts(c) { // save the typeface too, so it works offline from the first visit
  const r = await fetch(FONT); await c.put(FONT, r.clone());
  const latin = [...(await r.text()).matchAll(/\/\* latin \*\/[^}]*url\((https:\/\/fonts\.gstatic\.com[^)]+)\)/g)].map(m => m[1]);
  await c.addAll(latin);
}
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(async c => { await c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))); await fonts(c).catch(() => { }); await self.skipWaiting() })));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('mpl-') && x != CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url), font = /^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if (e.request.method != 'GET' || (u.origin != location.origin && !font)) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE), hit = await c.match(e.request, { ignoreSearch: !font, ignoreVary: true });
    if (font && hit) return hit;
    const net = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r });
    if (!hit) return net;
    return Promise.race([net.then(r => r.ok ? r : hit).catch(() => hit), new Promise(r => setTimeout(r, 2500, hit))]);
  })());
});
