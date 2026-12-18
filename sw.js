// Change the build ID whenever a shipped asset changes.
const PREFIX = 'finleys-turbo:' + self.registration.scope + ':';
const CACHE = PREFIX + '3.3.1-r1';
const origin = new URL(self.registration.scope);
const development = ['localhost','127.0.0.1','[::1]'].includes(origin.hostname) && origin.port === '8080';
const ASSETS = [
  './','./index.html','./manifest.webmanifest','./css/arcade.css','./css/settings.css','./css/game.css',
  './js/racing-sprites.js','./js/racing.js','./js/racing-track.js','./js/racing-rules.js','./js/maths-hints.js','./js/practice-track.js','./js/practice.js','./js/maths.js','./css/practice.css','./js/four.js','./js/four-rules.js','./js/four-worker.js','./js/race-setup.js','./css/four.css','./js/grid-game.js','./js/noughts.js','./css/workshop.css','./js/words.js','./js/word-desk.js','./js/spelling.js','./js/workshop.js','./js/workshop-rules.js','./js/workshop-art.js','./js/match.js','./js/game-colours.js','./js/round-result.js',
  './js/app.js','./js/model.js','./js/schema.js','./js/pin.js','./js/catalog.js',
  './js/settings.js','./js/avatars.js','./js/icons.js','./js/zones.js','./js/pwa.js',
  './assets/badge.svg','./assets/hero-track.svg','./assets/red-rocket.svg','./assets/blue-lightning.svg',
  './assets/orange-outlaw.svg','./assets/midnight-drift.svg','./assets/rally-rebel.svg','./assets/purple-viper.svg','./assets/arctic-beast.svg','./assets/crimson-gt.svg','./assets/neon-phantom.svg','./assets/inferno-x.svg',
  './assets/toxic-turbo.svg','./assets/golden-phantom.svg','./assets/game-zone.svg','./assets/adventure.svg',
  './assets/brain-boost.svg','./assets/maths-racing.svg','./assets/icon-180.png','./assets/icon-192.png','./assets/icon-512.png'
];
self.addEventListener('install', event => {
  if (development) { event.waitUntil(self.skipWaiting()); return; }
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS.map(path =>
    new Request(new URL(path, self.registration.scope), {cache:'reload'})
  ))));
});
// A new build waits for open arcade windows to close before replacing their shell.
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith(PREFIX) && (development || k!==CACHE)).map(k => caches.delete(k)));
    await self.clients.claim();
    if (development) await self.registration.unregister();
  })());
});
self.addEventListener('fetch', event => {
  if (development || event.request.method !== 'GET' || !event.request.url.startsWith(self.registration.scope)) return;
  event.respondWith((async () => {
    const cache=await caches.open(CACHE);
    const url = new URL(event.request.url);
    url.search = '';
    const index = new URL('index.html', self.registration.scope);
    if (event.request.mode === 'navigate' && (url.href === self.registration.scope || url.href === index.href)) {
      return await cache.match(index) || fetch(event.request);
    }
    return await cache.match(event.request) || fetch(event.request);
  })());
});

