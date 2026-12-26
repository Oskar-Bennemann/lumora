import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { parseErklaert, shown } from '../src/content/erklaertText'

const DIR = 'src/content/erklaert'
const files = readdirSync(DIR).filter((f) => f.endsWith('.txt'))
const lessons = readdirSync('src/content/lessons', { recursive: true }).map(String).filter((f) => f.endsWith('.md')).map((f) => f.split('/').pop()!.slice(0, -3))

describe('Gesprochene Erklärungen', () => {
  it.each(files)('%s hält die Regeln ein', (f) => {
    expect(lessons).toContain(f.slice(0, -4))
    const src = readFileSync(`${DIR}/${f}`, 'utf8'), parts = parseErklaert(src), paras = parts.flatMap((p) => p.paras), text = paras.join(' ')
    const problems: string[] = []
    if (!src.startsWith('## ')) problems.push('beginnt nicht mit einem Kapitel')
    if (parts.length < 4 || parts.length > 6) problems.push(`${parts.length} Kapitel`)
    for (const p of parts) if (!p.paras.length || p.title.length > 40) problems.push('Kapitel: ' + p.title)
    const n = text.split(/\s+/).length
    if (n < 650 || n > 1050) problems.push(`${n} Wörter`)
    for (const m of text.matchAll(/.{0,20}(?:[\d()/*_$=+<>%€°²³→#[\]{}|]|\b(?:z\. ?B|bzw|ca|usw|d\. ?h|u\. ?a|vgl|Nr|Mio|Mrd|Abb)\.).{0,20}/g)) problems.push('nicht sprechbar: ' + m[0])
    for (const p of paras) {
      if (p.split(/\s+/).length > 110) problems.push('Absatz zu lang: ' + p.slice(0, 50))
      for (const s of p.split(/(?<=[.!?…])\s+/)) if (s.split(/\s+/).length > 30) problems.push('Satz zu lang: ' + s.slice(0, 60))
    }
    const pauses = src.split('\n').filter((l) => l.trim() === '[pause]').length
    if (pauses < 2 || pauses > 4) problems.push(`${pauses} Denkpausen`)
    if ((src.match(/\[en\]/g) ?? []).length !== (src.match(/\[\/en\]/g) ?? []).length) problems.push('[en] nicht geschlossen')
    expect(problems).toEqual([])
  })
  it.each(files.filter((f) => existsSync(`${DIR}/${f.slice(0, -4)}.json`)))('%s passt zur Aufnahme', (f) => {
    const id = f.slice(0, -4), info = JSON.parse(readFileSync(`${DIR}/${id}.json`, 'utf8')) as { sec: number; at: number[] }
    expect(info.at.length).toBe(parseErklaert(readFileSync(`${DIR}/${f}`, 'utf8')).flatMap((p) => p.paras).length)
    expect(info.at).toEqual([...info.at].sort((a, b) => a - b))
    // 64 kbit/s: Die Dateigröße verrät eine abgeschnittene Aufnahme.
    expect(Math.abs(statSync(`public/media/erklaert/${id}.mp3`).size / 8000 - info.sec)).toBeLessThan(6)
  })
  it('zeigt Abkürzungen in üblicher Schreibweise', () => {
    expect(shown('Die D-N-A-Polymerase, C-O-zwei, der p-H-Wert, ein U-Boot, die D-D-R-Bürger und die x-Achse')).toBe('Die DNA-Polymerase, CO₂, der pH-Wert, ein U-Boot, die DDR-Bürger und die x-Achse')
  })
})
