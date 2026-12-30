/* keeps what was already opened on the device: opens fast, and those parts work without internet */
const C = 'gk-mahal-196a329dfd';
addEventListener('install', () => skipWaiting());
addEventListener('activate', e => e.waitUntil(caches.keys().then(L => Promise.all(L.filter(k => k.startsWith('gk-mahal-') && k !== C).map(k => caches.delete(k)))).then(() => clients.claim())));
addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (e.request.mode === 'navigate') return e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(C).then(c => c.put('./', k)); } return r; }).catch(() => caches.open(C).then(c => c.match('./'))));
  e.respondWith(caches.open(C).then(async c => { const m = await c.match(u.href); if (m) return m; const r = await fetch(e.request); if (r.status === 200) c.put(u.href, r.clone()); return r; }));
});
/* the page asks for this once after it opened, so the next visit also works without internet */
addEventListener('message', e => { if (Array.isArray(e.data)) e.waitUntil(caches.open(C).then(async c => { for (const f of e.data) { const u = new URL(f, location.href).href; if (!await c.match(u)) await c.add(u).catch(() => {}); } })); });
