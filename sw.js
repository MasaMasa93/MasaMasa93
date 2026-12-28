const CACHE_NAME = 'family-hub-cache-v8';
const ASSETS = [
  '/MasaMasa93/',
  '/MasaMasa93/index.html',
  '/MasaMasa93/manifest.json',
  '/MasaMasa93/icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
