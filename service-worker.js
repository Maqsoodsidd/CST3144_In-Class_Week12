var cacheName = 'skillspace-v1';
var cacheFiles = [
    'index.html',
    'products.js',
    'styles.css',
    'petstore.webmanifest',
    'image/favicon.svg',
    'image/course-hero.jpg',
    'image/products/course-padel.jpg',
    'image/products/course-swimming.jpg',
    'image/products/course-tennis.jpg',
    'image/products/course-football.jpg',
    'image/products/course-music.jpg',
    'image/products/course-arabic.jpg',
    'image/products/course-badminton.jpg',
    'image/products/course-art.jpg',
    'image/products/course-cricket.jpg',
    'image/products/course-basketball.jpg',
    'image/products/course-robotics.jpg',
    'image/products/course-dance.jpg'
];

self.addEventListener('install', (e) => {
    console.log('[Service Worker] Install');
    e.waitUntil(
        caches.open(cacheName).then((cache) => {
            console.log('[Service Worker] Caching all the files');
            return cache.addAll(cacheFiles);
        })
    );
});

self.addEventListener('fetch', (e) => {
    console.log('[Service Worker] Fetched resource ' + e.request.url);
    e.respondWith(
        caches.match(e.request).then((response) => {
            console.log('[Service Worker] Fetching resource: ' + e.request.url);
            return response || fetch(e.request);
        })
    );
});

