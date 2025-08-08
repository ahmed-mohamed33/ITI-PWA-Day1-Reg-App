const staticCacheName = 'static-v1';
const quotesCacheName = 'quotes-v1';

const filesToCache = [
    '/',
    '/index.html',
    '/style.css',
    '/manifest.json',
    '/assets/man.PNG',
    '/assets/girl.PNG',
    '/pwa-install.js',
    '/validation.js',
    '/utils.js',
    '/welcome.html',
    '/welcome.js',
    '/quotes.html',
    '/quotes.js',
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(staticCacheName).then((cache) => cache.addAll(filesToCache))
    );
    self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((keys) =>
            Promise.all(
                keys
                    .filter((key) => key !== staticCacheName && key !== quotesCacheName)
                    .map((key) => caches.delete(key))
            )
        )
    );
    self.clients.claim();
});

self.addEventListener('fetch', (event) => {
    const url = new URL(event.request.url);

    if (url.origin === 'https://dummyjson.com' && url.pathname.startsWith('/quotes')) {
        event.respondWith(getQuotesFromNetworkFirst(event.request));
        return;
    }

    if (url.origin === self.location.origin) {
        event.respondWith(cacheFirst(event.request));
        return;
    }
});

async function cacheFirst(request) {
    const cached = await caches.match(request);
    if (cached) return cached;
    try {
        const response = await fetch(request);
        const cache = await caches.open(staticCacheName);
        cache.put(request, response.clone());
        return response;
    } catch (_) {
        return caches.match('/index.html');
    }
}

async function getQuotesFromNetworkFirst(request) {
    try {
        const response = await fetch(request);
        const cache = await caches.open(quotesCacheName);
        cache.put('https://dummyjson.com/quotes', response.clone());
        return response;
    } catch (_) {
        const cached = await caches.match('https://dummyjson.com/quotes');
        if (cached) return cached;
        return new Response(JSON.stringify({ quotes: [], error: 'offline' }), {
            headers: { 'Content-Type': 'application/json' },
            status: 200,
        });
    }
}


