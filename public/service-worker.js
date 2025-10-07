const CACHE_NAME = 'todo-cache-v1'; 
const urlsToCache = [
    "/",
    "/index.html",
    "/styles.css",
    "/main",
    "/icons/icon192x192.png",
    "/icons/icon512x512.png",
];

// Instalación: guarda los archivos en cache
self.addEventListener('install', (event) => { 
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll(urlsToCache);
        })
    );
    self.skipWaiting(); // fuerza a activar el SW inmediatamente
});

// Activación: limpia caches antiguas
self.addEventListener('activate', (event) => { 
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cacheName) => { 
                    if (cacheName !== CACHE_NAME) { 
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
    self.clients.claim(); 
});

// Manejo de fetch: primero cache, si no hay, va a la red
self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request).then((cachedResponse) => {
            if (cachedResponse) {
                return cachedResponse; // devuelve del cache
            }
            return fetch(event.request) // si no está, va a la red
                .then((networkResponse) => {
                    return caches.open(CACHE_NAME).then((cache) => {
                        if(event.request.url.startsWith(self.location.origin)){
                            cache.put(event.request, networkResponse.clone());
                        }
                        return networkResponse;
                    });
                })
                .catch(() => {
                    // fallback si falla la red
                    if(event.request.mode === 'navigate'){
                        return caches.match('/index.html');
                    }
                });
        })
    );
});
