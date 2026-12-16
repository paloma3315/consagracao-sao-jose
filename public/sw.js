/* Service worker do PWA — funciona somente dentro do escopo do app no GitHub Pages. */
const CACHE = 'consagracao-sao-jose-__BUILD_HASH__';
const PRECACHE = /* __PRECACHE__ */ [
  './',
  'manifest.json',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/maskable-512.png',
  'icons/apple-touch-icon.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      await Promise.all(
        PRECACHE.map(async (path) => {
          try {
            const url = new URL(path, self.registration.scope).toString();
            const response = await fetch(url, { cache: 'reload' });
            if (response.ok) {
              await cache.put(url, response);
            }
          } catch {
            // Um recurso opcional fora do ar não deve impedir a instalação.
          }
        }),
      );
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((key) => key.startsWith('consagracao-sao-jose-') && key !== CACHE)
          .map((key) => caches.delete(key)),
      );
      await self.clients.claim();
    })(),
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') {
    return;
  }

  const scope = new URL(self.registration.scope);
  const url = new URL(request.url);
  if (url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) {
    return;
  }

  // Navegação: rede primeiro; sem conexão, usa o app salvo no cache.
  if (request.mode === 'navigate') {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE);
        try {
          const response = await fetch(request);
          const type = response.headers.get('content-type') || '';
          const isHtml = type.includes('text/html');
          if (response.ok && isHtml) {
            await cache.put(self.registration.scope, response.clone());
            return response;
          }
          // O GitHub Pages responde 404.html (cópia do index) em rotas diretas do SPA.
          if (response.status === 404 && isHtml) {
            return response;
          }
          const offline = await cache.match(self.registration.scope);
          return offline || response;
        } catch (error) {
          const offline = await cache.match(self.registration.scope);
          if (offline) {
            return offline;
          }
          throw error;
        }
      })(),
    );
    return;
  }

  // Arquivos estáticos (bundles com hash, fontes, imagens, ícones e manifesto): cache primeiro.
  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE);
      const cached = await cache.match(request);
      if (cached) {
        return cached;
      }
      try {
        const response = await fetch(request);
        if (response.ok) {
          await cache.put(request, response.clone());
        }
        return response;
      } catch (error) {
        const fallback = await cache.match(request, { ignoreSearch: true });
        if (fallback) {
          return fallback;
        }
        throw error;
      }
    })(),
  );
});
