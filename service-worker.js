self.addEventListener('install', e => {
  e.waitUntil(
    caches.open('rhino-store').then(cache => cache.addAll([
      '/',
      '/index.html',
      '/style.css',
      '/script.js',
      '/rhino.png',
      '/beep.mp3',
      '/manifest.json'
    ]))
  );
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(response => response || fetch(e.request))
  );
});
