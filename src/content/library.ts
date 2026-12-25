import { parseLesson, plainText, type Lesson } from './parse'
import type { LessonMeta, SubjectId } from './types'

// Die Kopfdaten werden beim Start gebraucht (Suche, Fortschritt), der Text erst beim Öffnen.
const raw = import.meta.glob<string>('./lessons/**/*.md', { query: '?raw', import: 'default' })
const byId = new Map(Object.entries(raw).map(([p, load]) => [p.split('/').pop()!.replace('.md', ''), load]))

import metaList from 'virtual:lesson-meta'
export const lessons: LessonMeta[] = metaList
const metaById = new Map(lessons.map((l) => [l.id, l]))
export const lessonMeta = (id: string) => metaById.get(id)
export const lessonsOf = (s: SubjectId) => lessons.filter((l) => l.subject === s).sort((a, b) => a.order - b.order)

const cache = new Map<string, Promise<Lesson>>()
export function loadLesson(id: string): Promise<Lesson> {
  const load = byId.get(id)
  if (!load) return Promise.reject(new Error(`Lektion „${id}“ gibt es nicht.`))
  let p = cache.get(id)
  if (!p) {
    p = load().then(parseLesson)
    p.catch(() => cache.delete(id))
    cache.set(id, p)
  }
  return p
}

export interface Hit { lesson: LessonMeta; section: string; sectionId: string; snippet: string; score: number }
let index: Promise<{ lesson: LessonMeta; section: string; sectionId: string; text: string; low: string }[]> | null = null
const norm = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss')
const strip = (s: string) => s.replace(/\*\*|\*|`/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\$([^$]*)\$/g, (_, t: string) => t.replace(/\\(text|mathrm)\{([^}]*)\}/g, '$2').replace(/\\cdot/g, '·').replace(/\\[,;]/g, ' ').replace(/[\\{}]/g, ''))

export async function search(q: string): Promise<Hit[]> {
  index ??= Promise.all(lessons.map((m) => loadLesson(m.id))).then((ls) =>
    ls.flatMap((l) => l.sections.map((s) => {
      const text = strip(s.blocks.map(plainText).join(' '))
      return { lesson: l.meta, section: s.title, sectionId: s.id, text, low: norm(text) }
    })))
  const words = norm(q).split(/\s+/).filter((w) => w.length > 1)
  if (!words.length) return []
  const best = new Map<string, Hit>()
  for (const e of await index) {
    const head = norm(`${e.lesson.title} ${e.lesson.tags.join(' ')}`)
    if (!words.every((w) => head.includes(w) || e.low.includes(w))) continue
    let score = 0
    for (const w of words) score += (norm(e.lesson.title).includes(w) ? 40 : 0) + (head.includes(w) ? 20 : 0) + (norm(e.section).includes(w) ? 8 : 0) + Math.min(e.low.split(w).length - 1, 6)
    const at = Math.max(0, e.low.indexOf(words.find((w) => e.low.includes(w)) ?? ' '))
    const start = Math.max(0, at - 50)
    const snippet = (start ? '… ' : '') + e.text.slice(start, at + 110).trim() + ' …'
    const prev = best.get(e.lesson.id)
    if (!prev || prev.score < score) best.set(e.lesson.id, { lesson: e.lesson, section: e.section, sectionId: e.sectionId, snippet, score })
  }
  return [...best.values()].sort((a, b) => b.score - a.score).slice(0, 30)
}
