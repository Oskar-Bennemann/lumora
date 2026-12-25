import { get, list, set } from '../../storage/store'
import { addDays, dayKey } from './schedule'

export interface Day { tasks: number; cards: number }
// Jedes Gerät zählt für sich, damit der Abgleich zwischen iPhone und iPad nichts überschreibt.
let dev = ''
function device() {
  if (dev) return dev
  try { dev = localStorage.getItem('lumora-geraet') ?? '' } catch { /* privater Modus */ }
  if (!dev) { dev = Math.random().toString(36).slice(2, 8); try { localStorage.setItem('lumora-geraet', dev) } catch { /* privater Modus */ } }
  return dev
}
export function logActivity(kind: keyof Day) {
  const key = `day:${dayKey()}/${device()}`, d = get<Day>(key) ?? { tasks: 0, cards: 0 }
  set(key, { ...d, [kind]: d[kind] + 1 })
}
/** Die letzten n Tage, der älteste zuerst. */
export function activity(n: number, now = new Date()): (Day & { date: Date })[] {
  const sum = new Map<string, Day>()
  for (const r of list<Day>('day:')) {
    const k = r.key.slice(4, 14), s = sum.get(k) ?? { tasks: 0, cards: 0 }
    sum.set(k, { tasks: s.tasks + r.value.tasks, cards: s.cards + r.value.cards })
  }
  return Array.from({ length: n }, (_, i) => { const date = addDays(now, i - n + 1); return { date, ...(sum.get(dayKey(date)) ?? { tasks: 0, cards: 0 }) } })
}
