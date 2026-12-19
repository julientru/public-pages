/* The service worker (written to dist/sw.ts by vite.config.ts, registered by src/boot.ts on https pages only).
It keeps a copy of the game (index.html and its game-<hash>.js) on the phone, so the game still opens with no internet:
then the title screen offers single player and the voyage is kept on the device until the internet is back.
The page itself is asked from the internet first (a new version shows at once when there is one) and taken from the
copy only when the internet can't be reached in a few seconds. The game file is named by its content, so the copy of
a game file is never stale. Supabase and every other site are left alone. */
/** This file runs as a classic service worker (no modules): `self` is the worker's global scope. */
const sw = self;
const CACHE = "plunder-3.2.0-game-h3ajcqm6.js";
const FILES = [
	"./",
	"./index.html",
	"./game-h3ajcqm6.js",
	"./icon.svg",
	"./icon-32.png",
	"./apple-touch-icon.png",
	"./manifest.webmanifest"
];
sw.addEventListener("install", (e) => {
	e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => sw.skipWaiting()));
});
sw.addEventListener("activate", (e) => {
	e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith("plunder-") && k !== CACHE).map((k) => caches.delete(k)))).then(() => sw.clients.claim()));
});
/** The internet first, but no longer than `ms`: then this phone's copy. */
function netFirst(req, ms) {
	return new Promise((resolve) => {
		let done = false;
		const fromCache = () => caches.match(req, { ignoreSearch: true }).then((r) => r || caches.match("./index.html"));
		const t = setTimeout(() => fromCache().then((r) => {
			if (r && !done) {
				done = true;
				resolve(r);
			}
		}), ms);
		// the page is checked with the website every time (no-cache), so a reload always brings the newest version (src/update.ts)
		(req.mode === "navigate" ? fetch(req.url, {
			cache: "no-cache",
			credentials: "same-origin",
			redirect: "manual"
		}) : fetch(req)).then((res) => {
			if (res && res.ok) {
				const copy = res.clone();
				caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
			}
			if (!done) {
				done = true;
				clearTimeout(t);
				resolve(res);
			}
		}).catch(() => {
			clearTimeout(t);
			fromCache().then((r) => {
				if (!done) {
					done = true;
					resolve(r || Response.error());
				}
			});
		});
	});
}
sw.addEventListener("fetch", (e) => {
	const req = e.request, url = new URL(req.url);
	if (req.method !== "GET" || url.origin !== sw.location.origin) return;
	if (req.mode === "navigate" || /\/(index\.html)?$/.test(url.pathname)) return e.respondWith(netFirst(req, 4e3));
	if (/\/game-[A-Za-z0-9]+\.js$/.test(url.pathname)) e.respondWith(caches.match(req).then((r) => r || fetch(req)));
});
