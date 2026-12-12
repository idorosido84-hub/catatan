// Hanya agar aplikasi bisa dipasang di layar HP. Tidak menyimpan data catatan.
const CACHE='catatan-launcher-v2';
const FILES=['./','./index.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{ if(new URL(e.request.url).origin!==location.origin) return;
  e.respondWith(fetch(e.request).catch(()=>caches.match(e.request))); });
