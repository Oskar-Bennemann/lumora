/** Wiederholung mit wachsenden Abständen. Reine Rechenfunktionen, Tage zählen in Ortszeit. */
export type Grade = 'nochmal' | 'unsicher' | 'gewusst'
/** due: Kalendertag (JJJJ-MM-TT), ivl: aktueller Abstand in Tagen. */
export interface CardState { due: string; ivl: number; seen: number }

const p2 = (n: number) => String(n).padStart(2, '0')
export const dayKey = (d = new Date()) => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`
export const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)

/**
 * Nächster Termin. daysToExam: verbleibende Tage bis zur BLF im Fach. Dann liegt die nächste
 * Wiederholung spätestens auf halbem Weg zur Prüfung, damit jede Karte vorher noch einmal kommt.
 */
export function review(s: CardState | undefined, g: Grade, now = new Date(), daysToExam?: number): CardState {
  const old = s?.ivl ?? 0
  let ivl = g === 'nochmal' ? 1 : g === 'unsicher' ? Math.max(1, Math.round(old * 1.2)) : old ? Math.max(old + 1, Math.round(old * 2.2)) : 3
  ivl = Math.min(ivl, 120)
  if (daysToExam !== undefined && daysToExam > 1) ivl = Math.max(1, Math.min(ivl, Math.ceil(daysToExam / 2)))
  return { due: dayKey(addDays(now, ivl)), ivl, seen: (s?.seen ?? 0) + 1 }
}
export const isDue = (s: CardState, now = new Date()) => s.due <= dayKey(now)

/** Verteilt Einträge so, dass gleiche Gruppen (Fächer) möglichst nicht aufeinander folgen. */
export function interleave<T>(xs: T[], group: (x: T) => string): T[] {
  const g = new Map<string, T[]>()
  for (const x of xs) g.set(group(x), [...(g.get(group(x)) ?? []), x])
  const out: T[] = []
  let last = ''
  while (out.length < xs.length) {
    const open = [...g].filter(([, v]) => v.length).sort((a, b) => b[1].length - a[1].length)
    const [k, v] = open.find(([k]) => k !== last) ?? open[0]
    out.push(v.shift()!); last = k
  }
  return out
}
export function shuffle<T>(xs: T[], rnd = Math.random): T[] {
  const a = [...xs]
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] }
  return a
}
