// Rendert die App-Icons aus icon.svg (benötigt Playwright): node scripts/icons.mjs
import { createRequire } from 'node:module'
import { readFileSync } from 'node:fs'
const { chromium } = createRequire(import.meta.url)('playwright')
const svg = readFileSync('public/icons/icon.svg', 'utf8')
const b = await chromium.launch()
for (const s of [180, 192, 512]) {
  const p = await b.newPage({ viewport: { width: s, height: s } })
  await p.setContent(`<style>*{margin:0}svg{display:block;width:${s}px;height:${s}px}</style>${svg}`)
  await p.screenshot({ path: `public/icons/icon-${s}.png` })
}
await b.close()
