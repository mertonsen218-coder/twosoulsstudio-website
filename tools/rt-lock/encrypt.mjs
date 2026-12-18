// Verschlüsselt einen Web-Spiel-Ordner für eine statische Seite (GitHub Pages).
// Aufruf: node encrypt.mjs <quellordner> <zielordner> <passwort>
import { readdirSync, readFileSync, writeFileSync, mkdirSync, rmSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
const [src, out, pw] = process.argv.slice(2);
const { subtle } = globalThis.crypto; const getRandomValues = (a) => globalThis.crypto.getRandomValues(a);
const ITER = 600000;
const salt = getRandomValues(new Uint8Array(16));
const base = await subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveKey']);
const key = await subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: ITER }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
const enc = async (buf) => { const iv = getRandomValues(new Uint8Array(12)); const c = new Uint8Array(await subtle.encrypt({ name: 'AES-GCM', iv }, key, buf)); const o = new Uint8Array(12 + c.length); o.set(iv); o.set(c, 12); return o; };
rmSync(join(out, 'e'), { recursive: true, force: true }); mkdirSync(join(out, 'e'), { recursive: true });
const files = [];
const walk = (d) => { for (const n of readdirSync(d)) { const p = join(d, n); if (statSync(p).isDirectory()) walk(p); else if (!n.startsWith('.')) files.push(relative(src, p).split('\\').join('/')); } };
walk(src);
const map = {};
for (const f of files) {
  const id = Buffer.from(getRandomValues(new Uint8Array(9))).toString('hex');
  writeFileSync(join(out, 'e', id + '.bin'), await enc(readFileSync(join(src, f))));
  map[f] = id;
}
writeFileSync(join(out, 'e', 'manifest.bin'), await enc(new TextEncoder().encode(JSON.stringify(map))));
const build = Buffer.from(getRandomValues(new Uint8Array(6))).toString('hex');
writeFileSync(join(out, 'e', 'manifest-' + build + '.bin'), readFileSync(join(out, 'e', 'manifest.bin')));
// manifest.bin bleibt als Kopie liegen: ältere Entsperr-Versionen im Browser merken so, dass das Passwort neu nötig ist.
writeFileSync(join(out, 'e', 'params.json'), JSON.stringify({ salt: Buffer.from(salt).toString('base64'), iter: ITER, build }));
console.log(files.length + ' Dateien verschlüsselt');
