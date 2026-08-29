/**
 * NEXUSVERSE Progressive Web App - Service Worker
 * Implements Cache-First caching for static shell and Stale-While-Revalidate for offline data.
 */

'use strict';

const CACHE_NAME = 'nexusverse-v2.1.0';
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/about.html',
  '/achievements.html',
  '/community.html',
  '/contact.html',
  '/dashboard.html',
  '/faq.html',
  '/leaderboard.html',
  '/login.html',
  '/notifications.html',
  '/pricing.html',
  '/privacy.html',
  '/profile.html',
  '/register.html',
  '/settings.html',
  '/terms.html',
  '/manifest.json',
  '/css/themes.css',
  '/js/app.js',
  '/js/audio.js',
  '/js/pwa.js',
  '/js/utils.js',
  '/js/theme.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_ASSETS).catch((err) => {
        console.warn('[PWA ServiceWorker] Pre-cache non-fatal warning:', err);
      });
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  // Skip non-GET requests and API calls
  if (event.request.method !== 'GET' || url.pathname.startsWith('/api/')) {
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) {
        // Fetch in background to revalidate cache
        fetch(event.request).then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, networkResponse);
            });
          }
        }).catch(() => {/* Offline */});

        return cachedResponse;
      }

      return fetch(event.request).then((networkResponse) => {
        if (!networkResponse || networkResponse.status !== 200 || networkResponse.type !== 'basic') {
          return networkResponse;
        }

        const responseToCache = networkResponse.clone();
        caches.open(CACHE_NAME).then((cache) => {
          cache.put(event.request, responseToCache);
        });

        return networkResponse;
      }).catch(() => {
        // Offline fallback for navigation
        if (event.request.mode === 'navigate') {
          return caches.match('/index.html');
        }
      });
    })
  );
});
