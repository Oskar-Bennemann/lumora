/** Kleiner Dateiserver mit Unterverzeichnis (wie GitHub Pages) und Range-Anfragen. */
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname, join, normalize } from 'node:path'
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg' }
export function serve(dir, port = 0, base = '/lumora/') {
  return new Promise((res) => {
    const s = createServer(async (q, r) => {
      const p = decodeURIComponent(new URL(q.url, 'http://x').pathname)
      if (!p.startsWith(base)) { r.writeHead(404); return r.end() }
      const f = normalize(p.slice(base.length) || 'index.html')
      try {
        const b = await readFile(join(dir, f)), h = { 'content-type': T[extname(f)] ?? 'application/octet-stream', 'cache-control': 'no-cache' }
        const m = /bytes=(\d+)-(\d*)/.exec(q.headers.range ?? '')
        if (m) { const a = +m[1], e = m[2] ? +m[2] : b.length - 1; r.writeHead(206, { ...h, 'content-range': `bytes ${a}-${e}/${b.length}` }); return r.end(b.subarray(a, e + 1)) }
        r.writeHead(200, h); r.end(b)
      } catch { r.writeHead(404); r.end() }
    }).listen(port, () => res({ url: `http://localhost:${s.address().port}${base}`, close: () => { s.closeAllConnections(); s.close() } }))
  })
}
