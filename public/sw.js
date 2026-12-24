const CACHE_NAME = 'devbits-static-v2'
const ASSET_PATTERN = /\.(?:js|css|woff2?|png|jpe?g|webp|svg)$/
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))).then(() => self.clients.claim()))
})
self.addEventListener('fetch', (event) => {
  const request = event.request
  const url = new URL(request.url)
  if (request.method !== 'GET' || url.origin !== self.location.origin || url.pathname.startsWith('/api/')) return
  if (!url.pathname.startsWith('/assets/') || !ASSET_PATTERN.test(url.pathname)) return
  const network = fetch(request).then((response) => {
    if (response.ok) return caches.open(CACHE_NAME).then((cache) => cache.put(request, response.clone())).then(() => response)
    return response
  })
  event.waitUntil(network.catch(() => undefined))
  event.respondWith(caches.open(CACHE_NAME).then(async (cache) => (await cache.match(request)) || network))
})
