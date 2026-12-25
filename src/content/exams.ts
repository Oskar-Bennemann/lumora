import { parseLesson, parseMeta, type Lesson } from './parse'
const raw = import.meta.glob<string>('./exams/*.md', { query: '?raw', import: 'default', eager: true })
/** Probeprüfungen: gleiches Format wie Lektionen, Aufgaben tragen Bewertungseinheiten. */
export const exams = Object.values(raw).map((r) => parseMeta(r).meta).sort((a, b) => a.order - b.order)
const src = new Map(Object.values(raw).map((r) => [parseMeta(r).meta.id, r]))
export const loadExam = (id: string): Lesson | null => { const r = src.get(id); return r ? parseLesson(r) : null }
