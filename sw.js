// Service worker de Promemoria : ouverture instantanée et fonctionnement hors ligne.
//
// - La page (index.html) : réseau d’abord, pour voir tout de suite une nouvelle version ;
//   si le réseau ne répond pas en 2,5 s ou est absent, la copie enregistrée est utilisée.
// - Les autres fichiers (CSS, JS, icônes) : copie enregistrée d’abord, donc aucun téléchargement.
//   index.html les appelle avec ?v=<numéro de version> : à chaque publication, les adresses changent
//   et les nouveaux fichiers sont téléchargés une seule fois ; les anciennes copies sont supprimées.
// Ce fichier n’a pas besoin d’être modifié quand on ajoute un fichier à l’appli.
const CACHE = 'promemoria-v2';
const PAGE_TIMEOUT = 2500;
// Fichiers appelés par le CSS (index.html ne les nomme pas) : à garder aussi pour le premier usage hors ligne.
const EN_PLUS = ['fonts/caprasimo.woff2'];

self.addEventListener('install', e => {
  // Enregistre la page et tous les fichiers qu’elle appelle, pour un premier usage hors ligne.
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    const res = await fetch('index.html', { cache: 'no-store' });
    if (res.ok) {
      const html = await res.clone().text();
      await cache.put('index.html', res);
      const urls = [...html.matchAll(/(?:src|href)="([^"]+\.(?:js|css|png|webmanifest)(?:\?v=[^"]*)?)"/g)].map(m => m[1]);
      await Promise.all(urls.concat(EN_PLUS).map(u => cache.add(u).catch(() => {})));
    }
    self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  const isPage = req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('/index.html');
  e.respondWith(isPage ? page(req) : asset(req, url));
});

async function page(req) {
  const cache = await caches.open(CACHE);
  try {
    const res = await Promise.race([
      fetch(req.url, { cache: 'no-store' }),
      new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), PAGE_TIMEOUT))
    ]);
    if (res && res.ok) cache.put('index.html', res.clone());
    return res;
  } catch (err) {
    return (await cache.match('index.html')) || Response.error();
  }
}

async function asset(req, url) {
  const cache = await caches.open(CACHE);
  const hit = await cache.match(req);
  if (hit) return hit;
  try {
    const res = await fetch(req);
    if (res && res.ok) {
      await cache.put(req, res.clone());
      // Supprime les anciennes versions du même fichier.
      for (const k of await cache.keys()) {
        const u = new URL(k.url);
        if (u.pathname === url.pathname && u.search !== url.search) cache.delete(k);
      }
    }
    return res;
  } catch (err) {
    return (await cache.match(req, { ignoreSearch: true })) || Response.error();
  }
}
