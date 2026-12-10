// Service worker de Promemoria.
// Stratégie « réseau d'abord » : à chaque ouverture avec internet, l'appli télécharge
// la dernière version publiée (plus besoin de changer de numéro de version).
// Sans internet, elle s'ouvre depuis le cache.
const CACHE = 'parliamo-cache';
const FILES = [
  './',
  'index.html',
  'manifest.webmanifest',
  'css/style.css',
  'js/utils.js',
  'js/donnees/questions.js',
  'js/donnees/vocabulaire.js',
  'js/donnees/conjugaison.js',
  'js/donnees/grammaire.js',
  'js/donnees/redaction.js',
  'js/app.js',
  'js/grammaire.js',
  'js/vocabulaire.js',
  'js/entrainement.js',
  'js/revision.js',
  'js/dictee.js',
  'js/motdujour.js',
  'js/session.js',
  'js/sauvegarde.js',
  'js/demarrage.js',
  'icon-192.png',
  'icon-512.png',
  'icon-maskable-512.png',
  'apple-touch-icon.png'
];
const TIMEOUT_MS = 4000; // réseau trop lent : on prend la copie en cache

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(networkFirst(req));
});

async function networkFirst(req) {
  const cache = await caches.open(CACHE);
  const fromCache = () => cache.match(req, { ignoreSearch: true }).then(r => r || cache.match('index.html'));
  try {
    const net = fetch(req.url, { cache: 'no-cache' }); // force la vérification auprès du serveur
    const res = await Promise.race([
      net,
      new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), TIMEOUT_MS))
    ]);
    if (res && res.ok) cache.put(req, res.clone());
    return res;
  } catch (err) {
    return fromCache();
  }
}
