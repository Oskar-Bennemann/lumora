import { deg, rad } from './physics'
export interface Tri { a: number; b: number; c: number; alpha: number; beta: number; gamma: number; area: number }
/** Dreieck aus zwei Seiten und eingeschlossenem Winkel (Kosinussatz). */
export function sas(b: number, c: number, alpha: number): Tri {
  return sss(Math.sqrt(b * b + c * c - 2 * b * c * Math.cos(rad(alpha))), b, c)
}
export function sss(a: number, b: number, c: number): Tri {
  const cl = (x: number) => deg(Math.acos(Math.max(-1, Math.min(1, x))))
  const alpha = cl((b * b + c * c - a * a) / (2 * b * c)), beta = cl((a * a + c * c - b * b) / (2 * a * c))
  return { a, b, c, alpha, beta, gamma: 180 - alpha - beta, area: 0.5 * b * c * Math.sin(rad(alpha)) }
}
/** Zwei Seiten und ein gegenüberliegender Winkel: keine, eine oder zwei Lösungen. Gesucht sind die Winkel beta. */
export function ssaAngles(a: number, b: number, alpha: number): number[] {
  const s = (b * Math.sin(rad(alpha))) / a
  if (s > 1 + 1e-12) return []
  const b1 = deg(Math.asin(Math.min(1, s)))
  return [b1, 180 - b1].filter((x, i) => x + alpha < 180 - 1e-9 && (i === 0 || Math.abs(x - b1) > 1e-9))
}
export const SOLIDS = {
  zylinder: { name: 'Zylinder', V: (r: number, h: number) => Math.PI * r * r * h, O: (r: number, h: number) => 2 * Math.PI * r * (r + h) },
  kegel: { name: 'Kegel', V: (r: number, h: number) => (Math.PI * r * r * h) / 3, O: (r: number, h: number) => Math.PI * r * (r + Math.hypot(r, h)) },
  pyramide: { name: 'Quadratische Pyramide', V: (a: number, h: number) => (a * a * h) / 3, O: (a: number, h: number) => a * a + 2 * a * Math.hypot(h, a / 2) },
  kugel: { name: 'Kugel', V: (r: number) => (4 / 3) * Math.PI * r ** 3, O: (r: number) => 4 * Math.PI * r * r },
  prisma: { name: 'Quader (quadratisch)', V: (a: number, h: number) => a * a * h, O: (a: number, h: number) => 2 * a * a + 4 * a * h },
} as const
export type Solid = keyof typeof SOLIDS
/** Verteilung der Augensumme von n Würfeln. */
export function diceSums(n: number): Map<number, number> {
  let d = new Map([[0, 1]])
  for (let i = 0; i < n; i++) {
    const e = new Map<number, number>()
    for (const [s, p] of d) for (let w = 1; w <= 6; w++) e.set(s + w, (e.get(s + w) ?? 0) + p / 6)
    d = e
  }
  return d
}
export function moments(d: Map<number, number>) {
  let mu = 0, v = 0
  for (const [x, p] of d) mu += x * p
  for (const [x, p] of d) v += (x - mu) ** 2 * p
  return { mu, variance: v, sigma: Math.sqrt(v) }
}
/** Kontostand nach n Jahren; Rate wird am Jahresende gezahlt (Tilgung) */
export function loan(K: number, p: number, rate: number, max = 60) {
  const rows: { year: number; interest: number; repay: number; rest: number }[] = []
  let rest = K
  for (let year = 1; year <= max && rest > 0.005; year++) {
    const interest = (rest * p) / 100
    if (rate <= interest) return { rows, never: true }
    const pay = Math.min(rate, rest + interest)
    rest = rest + interest - pay
    rows.push({ year, interest, repay: pay - interest, rest })
  }
  return { rows, never: false }
}
