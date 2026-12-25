import type { LessonMeta } from '../../content/types'
import { BLF, day, type BlfId } from '../blf/dates'

export interface PlanWeek { start: Date; items: { lesson: LessonMeta; minutes: number }[]; minutes: number; review: boolean }
export interface Plan { weeks: PlanWeek[]; overflow: LessonMeta[]; needPerWeek: number }
export const monday = (d: Date) => { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return x }

/**
 * Verteilt offene BLF-Lektionen auf die Wochen bis zur Prüfung.
 * Die Woche vor dem ersten Termin bleibt für Wiederholung und Probeprüfungen frei.
 * Lektionen brauchen erfahrungsgemäß länger als die reine Lesezeit, daher Faktor 1,5 für Aufgaben und Pausen.
 */
export function makePlan(open: LessonMeta[], perWeek: number, now = new Date()): Plan {
  const by = (Object.keys(BLF) as BlfId[]).map((k) => open.filter((l) => l.blf === k).sort((a, b) => a.order - b.order))
  const queue: LessonMeta[] = []
  // Reihum aus den drei Fächern, damit keines liegen bleibt.
  for (let i = 0; by.some((l) => i < l.length); i++) for (const l of by) if (l[i]) queue.push(l[i])
  const cost = (l: LessonMeta) => Math.round((l.minutes * 1.5) / 5) * 5
  const weeks: PlanWeek[] = []
  const exam = day(BLF.deutsch.date), lastStudy = new Date(exam); lastStudy.setDate(exam.getDate() - 7)
  for (let w = monday(now); w < exam; w = new Date(w.getFullYear(), w.getMonth(), w.getDate() + 7)) {
    const review = w >= lastStudy
    const wk: PlanWeek = { start: w, items: [], minutes: 0, review }
    // Die laufende Woche zählt nur anteilig.
    const left = Math.max(1, 7 - Math.max(0, Math.floor((now.getTime() - w.getTime()) / 864e5)))
    const cap = review ? 0 : perWeek * Math.min(1, left / 7)
    while (queue.length && !review && (wk.minutes + cost(queue[0]) <= cap || (!wk.items.length && left === 7))) { const l = queue.shift()!; wk.items.push({ lesson: l, minutes: cost(l) }); wk.minutes += cost(l) }
    weeks.push(wk)
  }
  const study = weeks.filter((w) => !w.review).length
  return { weeks, overflow: queue, needPerWeek: study ? Math.ceil(open.filter((l) => l.blf).reduce((s, l) => s + cost(l), 0) / study / 5) * 5 : 0 }
}
