import 'fake-indexeddb/auto'
import { readdirSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { parseLesson } from '../src/content/parse'
import { activity, logActivity } from '../src/features/practice/activity'
import { addDays, dayKey, interleave, isDue, review, type CardState } from '../src/features/practice/schedule'
import { standalone, TEXT_LESSONS } from '../src/features/practice/select'
import { apply } from '../src/storage/store'

const now = new Date(2027, 0, 30, 22)
describe('Wiederholung', () => {
  it('vergrößert den Abstand, solange die Karte gewusst wird', () => {
    let s: CardState | undefined, last = 0
    for (let i = 0; i < 5; i++) { s = review(s, 'gewusst', now); expect(s.ivl).toBeGreaterThan(last); last = s.ivl }
    expect(last).toBeLessThanOrEqual(120)
  })
  it('zeigt nicht gewusste Karten am nächsten Tag, auch über den Monatswechsel', () => {
    const s = review({ due: '2027-01-30', ivl: 40, seen: 5 }, 'nochmal', addDays(now, 1))
    expect(s).toEqual({ due: '2027-02-01', ivl: 1, seen: 6 })
    expect(isDue(s, now)).toBe(false); expect(isDue(s, new Date(2027, 1, 1, 0, 1))).toBe(true)
  })
  it('plant vor der Prüfung noch eine Wiederholung ein', () => {
    for (let d = 2; d < 60; d++) expect(review({ due: '', ivl: 60, seen: 9 }, 'gewusst', now, d).ivl).toBeLessThan(d)
    expect(review({ due: '', ivl: 10, seen: 3 }, 'gewusst', now, -5).ivl).toBe(22)
  })
  it('bleibt bei der Zeitumstellung auf dem richtigen Tag', () => expect(dayKey(addDays(new Date(2027, 2, 27, 23, 30), 1))).toBe('2027-03-28'))
})
it('mischt Fächer, ohne etwas zu verlieren', () => {
  const x = interleave(['a1', 'a2', 'a3', 'b1', 'b2', 'c1'], (s) => s[0])
  expect([...x].sort()).toEqual(['a1', 'a2', 'a3', 'b1', 'b2', 'c1'])
  x.slice(1).forEach((s, i) => expect(s[0]).not.toBe(x[i][0]))
})
it('zählt Übungstage und addiert Geräte', () => {
  logActivity('tasks'); logActivity('tasks'); logActivity('cards')
  apply([{ key: `day:${dayKey()}/anderes`, value: { tasks: 3, cards: 4 }, updatedAt: 1 }])
  expect(activity(7).at(-1)).toMatchObject({ tasks: 5, cards: 5 }); expect(activity(7)).toHaveLength(7)
})
describe('Lektionen liefern Übungsstoff', () => {
  const files = (readdirSync('src/content/lessons', { recursive: true }) as string[]).filter((f) => f.endsWith('.md'))
  const ls = files.map((f) => parseLesson(readFileSync('src/content/lessons/' + f, 'utf8')))
  it('jede Lektion hat Begriffe ohne Dopplung', () => {
    for (const l of ls) { const t = l.sections.flatMap((s) => s.blocks).flatMap((b) => (b.t === 'terms' ? b.items : [])); expect(t.length, l.meta.id).toBeGreaterThan(2); expect(new Set(t.map((x) => x.term)).size, l.meta.id).toBe(t.length); for (const x of t) expect(x.term && x.def, l.meta.id).toBeTruthy() }
  })
  it('Textlektionen gibt es wirklich', () => { for (const id of TEXT_LESSONS) expect(ls.some((l) => l.meta.id === id), id).toBe(true) })
  it('genug Aufgaben sind ohne die Lektion lösbar', () => {
    const t = ls.flatMap((l) => l.sections.flatMap((s) => s.blocks).flatMap((b) => (b.t === 'task' ? [b.task] : [])))
    expect(t.filter(standalone).length).toBeGreaterThan(t.length / 2)
  })
})
