// Entschlüsselt das Spiel im Browser. Die Dateien liegen nur verschlüsselt (AES-GCM) auf dem Server.
const ROOT = new URL('./', self.location).href;
const PLAY = ROOT + 'play/';
const TYPES = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', css: 'text/css; charset=utf-8', json: 'application/json',
  png: 'image/png', webp: 'image/webp', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', svg: 'image/svg+xml',
  woff2: 'font/woff2', woff: 'font/woff', ttf: 'font/ttf', mp3: 'audio/mpeg', ogg: 'audio/ogg', wav: 'audio/wav', m4a: 'audio/mp4', wasm: 'application/wasm' };
let state = null; // Promise<{key, map}>
const files = new Map();

const idb = () => new Promise((res, rej) => { const r = indexedDB.open('rt-lock', 1); r.onupgradeneeded = () => r.result.createObjectStore('k'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
const getKey = async () => { const db = await idb(); return new Promise((res) => { const t = db.transaction('k').objectStore('k').get('key'); t.onsuccess = () => res(t.result || null); t.onerror = () => res(null); }); };
const dropKey = async () => { const db = await idb(); await new Promise((res) => { const t = db.transaction('k', 'readwrite'); t.objectStore('k').delete('key'); t.oncomplete = res; t.onerror = res; }); };
const dec = async (key, buf) => crypto.subtle.decrypt({ name: 'AES-GCM', iv: buf.slice(0, 12) }, key, buf.slice(12));
const load = (name) => fetch(ROOT + 'e/' + name, { cache: 'no-cache' }).then((r) => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); });

const unlock = () => {
  if (!state) state = (async () => {
    const key = await getKey();
    if (!key) throw new Error('locked');
    // params.json immer frisch (Zeitstempel umgeht den CDN-Zwischenspeicher), Manifest-Name wechselt je Version.
    const params = await fetch(ROOT + 'e/params.json?t=' + Date.now(), { cache: 'no-store' }).then((r) => r.json());
    const map = JSON.parse(new TextDecoder().decode(await dec(key, await load('manifest-' + params.build + '.bin'))));
    return { key, map };
  })().catch(async (e) => { state = null; files.clear(); if (e.name === 'OperationError') await dropKey().catch(() => {}); throw e; });
  return state;
};

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('message', (e) => { if (e.data === 'reset') { state = null; files.clear(); } });

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || !url.href.startsWith(PLAY)) return;
  // Bei jedem Seitenaufruf Manifest neu laden, damit nach einem Update keine alten Dateien hängen bleiben.
  if (e.request.mode === 'navigate') { state = null; files.clear(); }
  e.respondWith((async () => {
    let path = decodeURIComponent(url.pathname.slice(new URL(PLAY).pathname.length));
    if (path === '' || path.endsWith('/')) path += 'index.html';
    let s;
    try { s = await unlock(); } catch (err) {
      return e.request.mode === 'navigate' ? Response.redirect(ROOT + '?locked=1', 302) : new Response('locked', { status: 403 });
    }
    const id = s.map[path];
    if (!id) return new Response('not found', { status: 404 });
    try {
      if (!files.has(path)) files.set(path, dec(s.key, await load(id + '.bin')));
      const body = await files.get(path);
      const ext = path.split('.').pop().toLowerCase();
      return new Response(body, { headers: { 'Content-Type': TYPES[ext] || 'application/octet-stream', 'X-Robots-Tag': 'noindex' } });
    } catch (err) {
      files.delete(path);
      return new Response('error', { status: 500 });
    }
  })());
});
