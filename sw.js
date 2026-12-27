// Ambil versi terbaru dulu; pakai simpanan saat tidak ada internet.
const C = 'tongkrongan-4';
const F = ['./', 'index.html', 'css/gaya.css', 'manifest.webmanifest', 'js/app.js', 'js/soal.js', 'js/mesin.js', 'js/mlbb.js', 'js/gambar.js', 'js/pemilik.js', 'js/backend.js', 'js/bot.js', 'js/suara.js', 'js/firebase-config.js', 'vendor/qrcode.mjs', 'vendor/firebase-app.js', 'vendor/firebase-auth.js', 'vendor/firebase-database.js', 'fonts/lilita-one-latin-400-normal.woff2', 'fonts/rubik-latin-wght-normal.woff2', 'icons/icon-192.png'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(C).then((c) => c.addAll(F)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x !== C && x.startsWith('tongkrongan-')).map((x) => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const s = r.clone(); caches.open(C).then((c) => c.put(e.request, s)); } return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || (e.request.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
});
