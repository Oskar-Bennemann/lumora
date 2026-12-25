/* Automatisch beim Build erzeugt. App-Shell wird vorab gespeichert, Audio beim ersten Abspielen oder auf Wunsch. */
const VERSION = '__VERSION__'
const SHELL = __SHELL__
const MEDIA = __MEDIA__
const CACHE = 'lumora-' + VERSION
const MEDIA_CACHE = 'lumora-media'

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL.map((u) => new Request(u, { cache: 'reload' })))))
})
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k.startsWith('lumora-') && k !== CACHE && k !== MEDIA_CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  )
})
self.addEventListener('message', (e) => {
  if (e.data === 'skip-waiting') self.skipWaiting()
  if (e.data === 'cache-media') {
    e.waitUntil(caches.open(MEDIA_CACHE).then((c) => c.addAll(MEDIA)).then(
      () => e.source.postMessage('media-cached'),
      () => e.source.postMessage('media-failed'),
    ))
  }
})
/* Safari verlangt für Audio Teilantworten (HTTP 206). */
async function ranged(req, res) {
  const m = /bytes=(\d+)-(\d*)/.exec(req.headers.get('range') || '')
  if (!m) return res
  const buf = await res.arrayBuffer()
  const start = +m[1]
  const end = m[2] ? Math.min(+m[2], buf.byteLength - 1) : buf.byteLength - 1
  return new Response(buf.slice(start, end + 1), {
    status: 206,
    headers: {
      'Content-Type': res.headers.get('Content-Type') || 'audio/mpeg',
      'Content-Range': `bytes ${start}-${end}/${buf.byteLength}`,
      'Content-Length': String(end - start + 1),
      'Accept-Ranges': 'bytes',
    },
  })
}
async function media(req) {
  const c = await caches.open(MEDIA_CACHE)
  let res = await c.match(req.url)
  if (!res) {
    res = await fetch(req.url)
    if (res.ok && res.status === 200) await c.put(req.url, res.clone())
  }
  return ranged(req, res)
}
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url)
  if (e.request.method !== 'GET' || url.origin !== location.origin) return
  if (url.pathname.includes('/media/')) return e.respondWith(media(e.request))
  if (e.request.mode === 'navigate') {
    return e.respondWith(caches.match('index.html', { cacheName: CACHE }).then((r) => r || fetch(e.request)))
  }
  e.respondWith(caches.match(e.request, { cacheName: CACHE, ignoreSearch: true }).then((r) => r || fetch(e.request)))
})
