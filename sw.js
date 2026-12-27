'use strict';

const cachePrefix = 'pursuit-light-simulator-';
const cacheName = cachePrefix + 'v4';
const appUrl = new URL('./', self.registration.scope).href;
const indexUrl = new URL('./index.html', appUrl).href;
const files = ['./', './index.html', './style.css?v=4', './app.js?v=4', './app.webmanifest', './icons/icon-192.png', './icons/icon-512.png'];
const assetUrls = new Set(files.map((file) => new URL(file, appUrl).href));

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(cacheName).then((cache) => cache.addAll(files.map((file) =>
    new Request(file, { cache: 'reload' })
  ))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(
    keys.filter((key) => key.startsWith(cachePrefix) && key !== cacheName).map((key) => caches.delete(key))
  )).then(() => self.clients.claim()));
});

async function loadPage(request) {
  try {
    return await fetch(request, { cache: 'no-cache' });
  } catch {
    const cache = await caches.open(cacheName);
    return cache.match(appUrl);
  }
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  url.search = '';
  if (request.mode === 'navigate' && (url.href === appUrl || url.href === indexUrl)) {
    event.respondWith(loadPage(request));
  } else if (assetUrls.has(request.url)) {
    event.respondWith(caches.open(cacheName).then(async (cache) => {
      return await cache.match(request) || fetch(request);
    }));
  }
});
