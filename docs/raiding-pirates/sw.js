/* The service worker (written to dist/sw.js by scripts/build.mjs, registered by src/boot.js on https pages only).
   It keeps a copy of the game (index.html and its game-<hash>.js) on the phone, so the game still opens with no internet:
   then the title screen offers single player and the voyage is kept on the device until the internet is back.
   The page itself is asked from the internet first (a new version shows at once when there is one) and taken from the
   copy only when the internet can't be reached in a few seconds. The game file is named by its content, so the copy of
   a game file is never stale. Supabase and every other site are left alone. */
const CACHE = 'plunder-2.69.1-game-DWCWHZUG.js';
const FILES = ['./', './index.html', './game-DWCWHZUG.js', './icon.svg', './icon-32.png', './apple-touch-icon.png', './manifest.webmanifest'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('plunder-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
/** The internet first, but no longer than `ms`: then this phone's copy. */
function netFirst(req, ms) {
  return new Promise(resolve => {
    let done = false; const fromCache = () => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('./index.html'));
    const t = setTimeout(() => fromCache().then(r => { if (r && !done) { done = true; resolve(r); } }), ms);
    // the page is checked with the website every time (no-cache), so a reload always brings the newest version (src/update.js)
    (req.mode === 'navigate' ? fetch(req.url, { cache: 'no-cache', credentials: 'same-origin', redirect: 'manual' }) : fetch(req)).then(res => {
      if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {}); }
      if (!done) { done = true; clearTimeout(t); resolve(res); }
    }).catch(() => { clearTimeout(t); fromCache().then(r => { if (!done) { done = true; resolve(r || Response.error()); } }); });
  });
}
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  if (req.mode === 'navigate' || /\/(index\.html)?$/.test(url.pathname)) return e.respondWith(netFirst(req, 4000));
  if (/\/game-[A-Za-z0-9]+\.js$/.test(url.pathname)) e.respondWith(caches.match(req).then(r => r || fetch(req)));
});
