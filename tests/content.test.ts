import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import katex from 'katex'
import { checkAnswer, INLINE, parseLesson, slug, type Block, type Lesson } from '../src/content/parse'
import { SOURCES } from '../src/content/sources'
import { subjects } from '../src/content/curriculum'
import { VISUALS } from '../src/visualizations'

const only = process.env.LESSON?.split(',')
const load = (dir: string) => readdirSync(dir, { recursive: true }).map(String).filter((f) => f.endsWith('.md')).map((f) => ({ file: f.split('/').pop()!.replace('.md', ''), src: readFileSync(`${dir}/${f}`, 'utf8') }))
const lessons = load('src/content/lessons'), exams = load('src/content/exams')
const ids = new Set(lessons.map((l) => l.file))
/** Lektionen, die laut Plan entstehen: Verweise darauf sind während der Erstellung zulässig. */
const planned = new Set(subjects.flatMap((s) => s.areas.flatMap((a) => a.topics.flatMap((t) => t.lessons ?? []))))

function* walk(bs: Block[]): Generator<Block> {
  for (const b of bs) {
    yield b
    if (b.t === 'call' || b.t === 'details') yield* walk(b.body)
    if (b.t === 'task') yield* walk([...b.task.question, ...b.task.hint, ...b.task.solution, ...b.task.mistake])
  }
}
const texts = (b: Block): string[] => {
  switch (b.t) {
    case 'h': case 'p': case 'quote': return [b.text]
    case 'list': return b.items
    case 'table': return [...b.head, ...b.rows.flat()]
    case 'call': case 'details': return [b.title]
    case 'terms': return b.items.flatMap((i) => [i.term, i.def])
    case 'task': return b.task.answer.kind === 'wahl' ? b.task.answer.options.map((o) => o.text) : []
    default: return []
  }
}
const tex = (s: string, display = false) => katex.renderToString(s, { throwOnError: true, displayMode: display, strict: (code: string) => (code === 'unicodeTextInMathMode' ? 'ignore' : 'error') })

for (const { file, src } of [...lessons, ...exams].filter((l) => !only || only.includes(l.file))) {
  const exam = exams.some((e) => e.file === file)
  describe(file, () => {
    let l!: Lesson
    it('lässt sich lesen', () => { l = parseLesson(src); expect(l.meta.id).toBe(file) })
    it('hat vollständige Kopfdaten', () => {
      const m = l.meta
      expect(m.title && m.summary && m.lehrplan).toBeTruthy()
      expect(m.minutes).toBeGreaterThan(5)
      expect(m.sources.length).toBeGreaterThan(0)
      for (const s of m.sources) expect(Object.keys(SOURCES), s).toContain(s)
      expect(subjects.some((s) => s.id === m.subject)).toBe(true)
      if (m.blf) expect(['deutsch', 'englisch', 'mathe']).toContain(m.blf)
      expect(new Set(l.sections.map((s) => s.id)).size).toBe(l.sections.length)
    })
    it('verweist nur auf Vorhandenes', () => {
      for (const b of walk(l.sections.flatMap((s) => s.blocks))) {
        if (b.t === 'vis') expect(Object.keys(VISUALS), b.id).toContain(b.id)
        if (b.t === 'audio') expect(existsSync('public/media/' + b.src), b.src).toBe(true)
        for (const t of texts(b)) for (const m of t.matchAll(/\]\(#\/lektion\/([\w-]+)/g)) expect(ids.has(m[1]) || planned.has(m[1]), m[1]).toBe(true)
      }
    })
    it('hat gültige Formeln und Tabellen', () => {
      for (const b of walk(l.sections.flatMap((s) => s.blocks))) {
        if (b.t === 'math') tex(b.tex, true)
        if (b.t === 'table') for (const r of b.rows) expect(r.length, r.join('|')).toBe(b.head.length)
        for (const t of texts(b)) {
          const plain = t.replace(/`[^`]*`/g, '')
          expect((plain.match(/\$/g) ?? []).length % 2, 'ungerade Zahl von $: ' + t).toBe(0)
          for (const m of plain.matchAll(/\$([^$]+)\$/g)) tex(m[1])
          expect(plain.split(INLINE).filter((_, i) => i % 2 === 0).join('§'), 'Sternchen ohne Partner').not.toContain('*')
          expect(plain, 'Baustein-Rest im Text').not.toMatch(/^:{2,3}\w|^@\w+/m)
          expect(plain.replace(/\$[^$]+\$/g, ''), 'Platzhalter für Zeilennummer').not.toMatch(/Z\. ?\{/)
        }
      }
    })
    it('hat brauchbare Aufgaben', () => {
      const tasks = l.sections.flatMap((s) => s.blocks).flatMap((b) => (b.t === 'task' ? [b.task] : []))
      expect(new Set(tasks.map((t) => slug(t.title))).size, 'Aufgabentitel müssen verschieden sein').toBe(tasks.length)
      expect(tasks.length).toBeGreaterThanOrEqual(exam ? 1 : 5)
      for (const t of tasks) {
        expect(t.question.length, t.title).toBeGreaterThan(0)
        expect(t.solution.length, `Lösung fehlt: ${t.title}`).toBeGreaterThan(0)
        if (exam) expect(t.points, t.title).toBeGreaterThan(0)
        const a = t.answer
        if (a.kind === 'zahl') { expect(Number.isFinite(a.value) && Number.isFinite(a.tol), t.title).toBe(true); expect(checkAnswer(a, String(a.value).replace('.', ',')), t.title).toBe(true) }
        if (a.kind === 'wahl') {
          expect(a.options.length, t.title).toBeGreaterThanOrEqual(2)
          const right = a.options.filter((o) => o.correct).length
          if (a.multi) expect(right, t.title).toBeGreaterThan(0); else expect(right, t.title).toBe(1)
        }
      }
    })
  })
}
it('Lehrplanmatrix verweist nur auf vorhandene Lektionen', () => {
  if (process.env.CONTENT_WIP || only) return
  expect([...planned].filter((id) => !ids.has(id))).toEqual([])
  expect([...ids].filter((id) => !planned.has(id))).toEqual([])
})

it('Zahleneingaben: mehrdeutiger Punkt gilt in beiden Lesarten', () => {
  const z = (value: number) => ({ kind: 'zahl' as const, value, tol: 0.001, unit: '' })
  expect(checkAnswer(z(3.125), '3.125')).toBe(true)
  expect(checkAnswer(z(3125), '3.125')).toBe(true)
  expect(checkAnswer(z(12500), '12.500')).toBe(true)
  expect(checkAnswer(z(3.125), '3,12')).toBe(false)
  expect(checkAnswer(z(-1.125), '−1.125')).toBe(true)
})
