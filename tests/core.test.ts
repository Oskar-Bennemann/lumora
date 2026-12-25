import 'fake-indexeddb/auto'
import { describe, expect, it } from 'vitest'
import { spoken } from '../src/content/spoken'
import { checkAnswer, parseLesson, parseNumber } from '../src/content/parse'
import { makeBackup, mergeRecords, parseBackup } from '../src/storage/backup'
import { apply, get, hydrate, list, remove, set, snapshot, wipe } from '../src/storage/store'
import { readAll } from '../src/storage/db'
import { daysUntil, inDays } from '../src/features/blf/dates'
import { makePlan } from '../src/features/calendar/plan'
import type { LessonMeta } from '../src/content/types'

describe('Zahleneingabe', () => {
  it.each([['3,5', 3.5], ['3.5', 3.5], ['1.234,5', 1234.5], ['12.500', 12500], ['−4', -4], ['1/4', 0.25], ['2·10^4', 20000], ['6,02*10^23', 6.02e23], ['5 · 10^-3', 0.005], [' 7 ', 7], ['0,001', 0.001], ['0.125', 0.125]])('%s', (s, v) => expect(parseNumber(s)).toBeCloseTo(v, 9))
  it.each(['', 'abc', '3,4,5x', '5 m'])('lehnt „%s“ ab', (s) => expect(parseNumber(s)).toBeNaN())
  it('vergleicht mit Toleranz und Text ohne Groß- und Kleinschreibung', () => {
    expect(checkAnswer({ kind: 'zahl', value: 9.81, tol: 0.05, unit: '' }, '9,8')).toBe(true)
    expect(checkAnswer({ kind: 'zahl', value: 9.81, tol: 0.05, unit: '' }, '9,7')).toBe(false)
    expect(checkAnswer({ kind: 'text', accepted: ['had gone'] }, ' Had gone. ')).toBe(true)
    expect(checkAnswer({ kind: 'wahl', multi: true, options: [{ text: 'a', correct: true }, { text: 'b', correct: true }] }, [0])).toBe(false)
  })
})
describe('Lektionsformat', () => {
  const head = '---\nid: x\nfach: bio\ntitel: T: mit Doppelpunkt\n---\n'
  it('meldet offene und unbekannte Bausteine', () => {
    expect(() => parseLesson(head + '# A\n:::merke M\nText')).toThrow(/nicht geschlossen/)
    expect(() => parseLesson(head + '# A\n:::quatsch\n:::')).toThrow(/Unbekannt/)
    expect(() => parseLesson(head + 'Text\n# A')).toThrow(/vor dem ersten/)
  })
  it('liest Aufgaben, Tabellen mit Betrag und Codeblöcke', () => {
    const l = parseLesson(head + '# A\n| a | $|x|$ |\n|---|---|\n| 1 | 2 |\n```\n# kein Abschnitt\n```\n:::aufgabe F | 2 | 4\nFrage\n@wahl\n( ) nein\n(x) ja\n@loesung\nWeil.\n:::')
    expect(l.meta.title).toBe('T: mit Doppelpunkt')
    expect(l.sections).toHaveLength(1)
    expect(l.sections[0].blocks[0]).toMatchObject({ t: 'table', head: ['a', '$|x|$'] })
    expect(l.sections[0].blocks[2]).toMatchObject({ t: 'task', task: { level: 2, points: 4, answer: { kind: 'wahl', multi: false } } })
  })
})
describe('Speicher und Abgleich', () => {
  it('schreibt in die Datenbank und lädt wieder', async () => {
    await hydrate(); set('note:a', 'Hallo'); set('fav:a', true); remove('fav:a')
    await new Promise((r) => setTimeout(r, 30))
    expect(get('fav:a')).toBeUndefined()
    expect((await readAll()).map((r) => [r.key, !!r.deleted])).toEqual([['fav:a', true], ['note:a', false]])
    expect(list('note:')).toHaveLength(1)
  })
  it('führt zwei Geräte zusammen: jüngere Änderung gewinnt, Löschungen gelten', () => {
    const a = [{ key: 'n1', value: 'alt', updatedAt: 1 }, { key: 'n2', value: 'neu', updatedAt: 9 }, { key: 'n3', value: 'x', updatedAt: 1 }]
    const b = parseBackup(JSON.stringify(makeBackup([{ key: 'n1', value: 'neuer', updatedAt: 5 }, { key: 'n2', value: 'älter', updatedAt: 3 }, { key: 'n3', value: null, updatedAt: 4, deleted: true }, { key: 'n4', value: 1, updatedAt: 1 }])))
    expect(mergeRecords(a, b.records).map((r) => r.key)).toEqual(['n1', 'n3', 'n4'])
    expect(mergeRecords(b.records, b.records)).toEqual([])
  })
  it('lehnt fremde Dateien ab', () => {
    expect(() => parseBackup('kein json')).toThrow(/JSON/)
    expect(() => parseBackup('{"app":"x"}')).toThrow(/nicht aus Lumora/)
    expect(() => parseBackup('{"app":"lumora","format":2,"records":[]}')).toThrow(/neueren/)
    expect(() => parseBackup('{"app":"lumora","format":1,"records":[{"key":1}]}')).toThrow(/beschädigt/)
  })
  it('löscht alles', async () => { apply([{ key: 'z', value: 1, updatedAt: 1 }]); await wipe(); expect(snapshot()).toEqual([]); expect(await readAll()).toEqual([]) })
})
describe('Termine und Lernplan', () => {
  const L = (id: string, blf: LessonMeta['blf'], minutes = 40, order = 1): LessonMeta => ({ id, blf, minutes, order, subject: 'mat', title: id, summary: '', tags: [], sources: [], lehrplan: '', interactive: false })
  it('zählt Kalendertage', () => {
    expect(daysUntil('2027-03-01', new Date(2026, 11, 24, 23, 59))).toBe(67)
    expect(daysUntil('2027-03-01', new Date(2027, 1, 28, 0, 1))).toBe(1)
    expect(['2027-03-01'].map((d) => inDays(daysUntil(d, new Date(2027, 2, 1, 12))))).toEqual(['heute'])
  })
  const many = Array.from({ length: 18 }, (_, i) => L('l' + i, (['deutsch', 'englisch', 'mathe'] as const)[i % 3], 40, i))
  it('verteilt alles, hält die Wochenzeit ein und lässt die letzte Woche frei', () => {
    const p = makePlan(many, 180, new Date(2026, 11, 28))
    expect(p.overflow).toEqual([])
    expect(p.weeks.flatMap((w) => w.items.map((i) => i.lesson.id)).sort()).toEqual(many.map((l) => l.id).sort())
    for (const w of p.weeks) expect(w.minutes).toBeLessThanOrEqual(180)
    expect(p.weeks.at(-1)).toMatchObject({ review: true, items: [] })
    expect(p.weeks.filter((w) => w.review)).toHaveLength(1)
  })
  it('meldet, wenn die Zeit nicht reicht, und der vorgeschlagene Wert genügt ungefähr', () => {
    const p = makePlan(many, 60, new Date(2027, 0, 25))
    expect(p.overflow.length).toBeGreaterThan(0)
    expect(makePlan(many, p.needPerWeek + 60, new Date(2027, 0, 25)).overflow).toEqual([])
  })
  it('ist nach der Prüfung leer', () => expect(makePlan(many, 100, new Date(2027, 2, 2)).weeks).toEqual([]))
})

describe('Vorlesetext für Formeln', () => {
  it.each([
    ['$\\frac{a}{b}$ cm', 'Bruch a durch b Ende Bruch cm'],
    ['$x^2 + 3{,}5$', 'x hoch 2 plus 3,5'],
    ['$\\sqrt{2}\\cdot 10^{-3}$', 'Wurzel aus 2 Ende Wurzel mal 10 hoch minus 3'],
    ['$(-2\\,|\\,5)$', '(minus 2; 5)'],
    ['$6\\sqrt2 + \\frac1x$', '6 Wurzel aus 2 Ende Wurzel plus Bruch 1 durch x Ende Bruch'],
    ['$\\mathrm{CH_2{=}CH{-}CH_3}$', 'CH 2 Doppelbindung CH Bindung CH 3'],
    ['**fett** und $30^\\circ$', 'fett und 30 Grad'],
  ])('%s', (a, b) => expect(spoken(a)).toBe(b))
})
