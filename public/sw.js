const CACHE_NAME = 'devbits-static-v1'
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
  event.respondWith(caches.open(CACHE_NAME).then(async (cache) => {
    const cached = await cache.match(request)
    const network = fetch(request).then((response) => { if (response.ok) cache.put(request, response.clone()); return response })
    return cached || network
  }))
})
