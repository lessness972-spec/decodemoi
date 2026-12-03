// Décode-Moi chez alwaysdata (Paris) : le même serveur que sur Cloudflare
// (worker.js, inchangé), avec deux remplaçants :
//   - le stockage KV « ROOMS » → une base SQLite dans un fichier (DECODEMOI_DATA, hors du code) ;
//   - les fichiers de Cloudflare → les fichiers de ce dossier lus sur le disque.
// alwaysdata récupère le dépôt GitHub toutes les 5 minutes : si worker.js ou ce
// fichier changent, le serveur s'arrête et alwaysdata le relance avec la nouvelle version.
import http from 'node:http';
import { readFile, stat, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';
import worker from './worker.js';

const ICI = path.dirname(fileURLToPath(import.meta.url));
const DONNEES = process.env.DECODEMOI_DATA || path.join(process.env.HOME || ICI, 'decodemoi-data');
await mkdir(DONNEES, { recursive: true, mode: 0o700 });
const sqlite = new DatabaseSync(path.join(DONNEES, 'decodemoi.sqlite'));
sqlite.exec('PRAGMA journal_mode = WAL; PRAGMA busy_timeout = 5000;');
sqlite.exec('CREATE TABLE IF NOT EXISTS kv (cle TEXT PRIMARY KEY, valeur TEXT NOT NULL, expire INTEGER)');

// Reprise unique des données exportées de Cloudflare
const IMPORT = process.env.DECODEMOI_IMPORT || path.join(ICI, 'import-cloudflare.json');
if (!sqlite.prepare('SELECT 1 FROM kv LIMIT 1').get()) {
  try {
    const lignes = JSON.parse(await readFile(IMPORT, 'utf8'));
    const ins = sqlite.prepare('INSERT OR REPLACE INTO kv (cle, valeur, expire) VALUES (?, ?, ?)');
    for (const l of lignes) ins.run(l.cle, l.valeur, l.expire ?? null);
    console.log(`Données reprises de Cloudflare : ${lignes.length} éléments.`);
  } catch (e) {
    if (e.code !== 'ENOENT') console.error('Import impossible :', e.message);
  }
}

// Même interface que Cloudflare KV pour ce dont worker.js se sert
const ROOMS = {
  async get(cle) {
    const l = sqlite.prepare('SELECT valeur, expire FROM kv WHERE cle = ?').get(cle);
    if (!l) return null;
    if (l.expire && l.expire < Date.now()) { sqlite.prepare('DELETE FROM kv WHERE cle = ?').run(cle); return null; }
    return l.valeur;
  },
  async put(cle, valeur, options = {}) {
    const expire = options.expirationTtl ? Date.now() + options.expirationTtl * 1000 : null;
    sqlite.prepare('INSERT OR REPLACE INTO kv (cle, valeur, expire) VALUES (?, ?, ?)').run(cle, String(valeur), expire);
  },
};
// Ménage des parties expirées, une fois par jour
setInterval(() => sqlite.prepare('DELETE FROM kv WHERE expire IS NOT NULL AND expire < ?').run(Date.now()), 86400000).unref();

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml', '.mp4': 'video/mp4', '.mp3': 'audio/mpeg', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json',
  '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.otf': 'font/otf',
};
const CACHES = new Set(['.git', 'node_modules']);
const ASSETS = {
  async fetch(requete) {
    let nom = decodeURIComponent(new URL(requete.url).pathname);
    if (nom.endsWith('/')) nom += 'index.html';
    const fichier = path.join(ICI, path.normalize(nom).replace(/^([/\\])+/, ''));
    const relatif = path.relative(ICI, fichier);
    if (relatif.startsWith('..') || CACHES.has(relatif.split(path.sep)[0]) || /\.(mjs|sqlite|md|toml)$/.test(relatif) || relatif === 'worker.js' || relatif.startsWith('import-')) {
      return new Response('Introuvable', { status: 404 });
    }
    try {
      if (!(await stat(fichier)).isFile()) throw new Error();
      return new Response(await readFile(fichier), { headers: { 'Content-Type': TYPES[path.extname(fichier).toLowerCase()] || 'application/octet-stream' } });
    } catch {
      return new Response('Introuvable', { status: 404 });
    }
  },
};

const env = { ROOMS, ASSETS, DEV_CODE: process.env.DEV_CODE };

// Nouvelle version du serveur récupérée depuis GitHub : on s'arrête, alwaysdata relance
const surveilles = ['worker.js', 'alwaysdata-server.mjs'];
const versions = await Promise.all(surveilles.map(f => stat(path.join(ICI, f)).then(s => s.mtimeMs)));
setInterval(async () => {
  const actuelles = await Promise.all(surveilles.map(f => stat(path.join(ICI, f)).then(s => s.mtimeMs).catch(() => 0)));
  if (actuelles.some((v, i) => v !== versions[i])) { console.log('Nouvelle version : redémarrage.'); process.exit(0); }
}, 60000).unref();

http.createServer(async (req, res) => {
  try {
    const morceaux = [];
    for await (const m of req) morceaux.push(m);
    const entetes = new Headers();
    for (const [k, v] of Object.entries(req.headers)) if (v !== undefined) entetes.set(k, Array.isArray(v) ? v.join(', ') : v);
    const requete = new Request(`https://${req.headers.host}${req.url}`, {
      method: req.method, headers: entetes, body: ['GET', 'HEAD'].includes(req.method) ? undefined : Buffer.concat(morceaux),
    });
    const reponse = await worker.fetch(requete, env);
    const sortie = {};
    reponse.headers.forEach((v, k) => { sortie[k] = v; });
    res.writeHead(reponse.status, sortie);
    res.end(req.method === 'HEAD' ? undefined : Buffer.from(await reponse.arrayBuffer()));
  } catch (e) {
    console.error(e);
    res.writeHead(500, { 'Content-Type': 'application/json' });
    res.end('{"error":"server_error"}');
  }
}).listen(Number(process.env.PORT) || 8101, process.env.IP || '::', () => console.log('Décode-Moi prêt'));
