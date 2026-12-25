/** Schreibt den Text jeder Lektion so nach src/content/vorlesen/<lektion>.txt, wie er vorgelesen wird. Aufruf nach `npm run build`: node scripts/vorlesetext.mjs [Verzeichnis] */
import { mkdirSync, readdirSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { serve } from '../tests/e2e/server.mjs'
const { chromium } = createRequire(import.meta.url)('playwright')
const srv = await serve(process.argv[2] || 'dist'), b = await chromium.launch()
const ids = readdirSync('src/content/lessons', { recursive: true }).map(String).filter((f) => f.endsWith('.md')).map((f) => f.split('/').pop().slice(0, -3))
mkdirSync('src/content/vorlesen', { recursive: true })
let n = 0
await Promise.all([0, 1, 2, 3].map(async () => {
  const p = await b.newPage()
  while (ids.length) {
    const id = ids.shift()
    await p.goto('about:blank'); await p.goto(srv.url + '#/lektion/' + id); await p.waitForSelector('section[data-lesen]')
    const t = await p.evaluate(() => globalThis.lesetext())
    n += t.length; writeFileSync(`src/content/vorlesen/${id}.txt`, t.join('\n') + '\n')
  }
}))
console.log(n, 'Absätze'); process.exit()
