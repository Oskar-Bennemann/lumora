import { get, list, set } from '../storage/store'
import { lessons, lessonsOf } from '../content/library'
import type { SubjectId } from '../content/types'

export interface Progress { state: 'begonnen' | 'fertig'; section?: string; opened: number; done?: number }
export type TaskResult = { result?: 'richtig' | 'teilweise' | 'falsch'; text?: string; tries?: number }

export const progress = (id: string) => get<Progress>('progress:' + id)
export function openLesson(id: string) {
  const p = progress(id)
  set('progress:' + id, { ...p, state: p?.state ?? 'begonnen', opened: Date.now() })
  const last = list<{ id: string }>('hist:')[0]
  if (last?.value.id !== id || Date.now() - last.updatedAt > 36e5) set('hist:' + Date.now(), { id })
}
export function setSection(id: string, section: string) {
  const p = progress(id)
  if (p && p.section !== section) set('progress:' + id, { ...p, section })
}
export function setDone(id: string, done: boolean) {
  const p = progress(id)
  set('progress:' + id, { ...p, opened: p?.opened ?? Date.now(), state: done ? 'fertig' : 'begonnen', done: done ? Date.now() : undefined })
}
export const ratio = (ids: { id: string }[]) => (ids.length ? ids.filter((l) => progress(l.id)?.state === 'fertig').length / ids.length : 0)
export const subjectRatio = (s: SubjectId) => ratio(lessonsOf(s))
export const recent = () => list<Progress>('progress:').map((r) => ({ id: r.key.slice(9), ...r.value })).filter((p) => lessons.some((l) => l.id === p.id)).sort((a, b) => b.opened - a.opened)
