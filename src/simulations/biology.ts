export type Rng = () => number
export function seeded(seed: number): Rng {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
/** Kreuzung zweier Genotypen eines Gens, z. B. 'Aa' × 'Aa'. Großbuchstabe steht vorn. */
export function cross(p1: string, p2: string): Record<string, number> {
  const out: Record<string, number> = {}
  for (const a of p1) for (const b of p2) { const g = [a, b].sort().join(''); out[g] = (out[g] ?? 0) + 0.25 }
  return out
}
const BASES = 'UCAG'
const AA = 'FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG'
export const AMINO: Record<string, string> = { F: 'Phe', L: 'Leu', S: 'Ser', Y: 'Tyr', C: 'Cys', W: 'Trp', P: 'Pro', H: 'His', Q: 'Gln', R: 'Arg', I: 'Ile', M: 'Met', T: 'Thr', N: 'Asn', K: 'Lys', V: 'Val', A: 'Ala', D: 'Asp', E: 'Glu', G: 'Gly', '*': 'Stopp' }
/** Standardcode: Codon der mRNA (5'→3') zur Aminosäure. */
export const codon = (c: string) => AMINO[AA[BASES.indexOf(c[0]) * 16 + BASES.indexOf(c[1]) * 4 + BASES.indexOf(c[2])]]
const PAIR: Record<string, string> = { A: 'U', T: 'A', G: 'C', C: 'G' }
/** Codogener Strang (3'→5' gelesen) zur mRNA (5'→3'). */
export const transcribe = (dna: string) => [...dna].map((b) => PAIR[b]).join('')
export function translate(mrna: string): string[] {
  const s = mrna.indexOf('AUG')
  if (s < 0) return []
  const out: string[] = []
  for (let i = s; i + 3 <= mrna.length; i += 3) { const a = codon(mrna.slice(i, i + 3)); if (a === 'Stopp') break; out.push(a) }
  return out
}
/** Selektion: Allel D dominant dunkel. Überlebenswahrscheinlichkeit je Farbe, danach Zufallspaarung bei fester Populationsgröße. */
export function selectionStep(p: number, survDark: number, survLight: number, size: number, rnd: Rng) {
  const q = 1 - p, wd = (1 - q * q) * survDark, wl = q * q * survLight, w = wd + wl
  if (w === 0) return p
  const p2 = ((p * p + p * q) * survDark) / w
  let n = 0
  for (let i = 0; i < 2 * size; i++) if (rnd() < p2) n++
  return n / (2 * size)
}

export interface Person { id: string; sex: 'm' | 'w'; ill: boolean; father?: string; mother?: string }
export type Mode = 'AR' | 'AD' | 'XR'
/** Genotypen als Allelpaare; a bzw. d ist das Krankheitsallel, bei XR steht Y für das Y-Chromosom. */
export const genotypes = (sex: 'm' | 'w', mode: Mode) => (mode === 'XR' ? (sex === 'm' ? ['AY', 'aY'] : ['AA', 'Aa', 'aa']) : ['AA', 'Aa', 'aa'])
export const isIll = (g: string, mode: Mode) => (mode === 'AD' ? g.includes('A') : !g.includes('A'))
const norm = (x: string, y: string) => (y === 'Y' ? x + y : x === 'Y' ? y + x : x > y ? y + x : x + y)
export function childOk(child: string, father: string, mother: string) {
  for (const f of father) for (const m of mother) if (norm(f, m) === child) return true
  return false
}
/** Prüft einen Erbgang am Stammbaum: mögliche Genotypen je Person oder null, wenn er nicht passt. Eltern stehen vor ihren Kindern. */
export function pedigree(ps: Person[], mode: Mode): Record<string, string[]> | null {
  const out: Record<string, Set<string>> = Object.fromEntries(ps.map((p) => [p.id, new Set<string>()]))
  const cur: Record<string, string> = {}
  let found = false
  const go = (i: number) => {
    if (i === ps.length) { found = true; for (const p of ps) out[p.id].add(cur[p.id]); return }
    const p = ps[i]
    for (const g of genotypes(p.sex, mode)) {
      if (isIll(g, mode) !== p.ill) continue
      if (p.father && p.mother && !childOk(g, cur[p.father], cur[p.mother])) continue
      cur[p.id] = g; go(i + 1)
    }
  }
  go(0)
  return found ? Object.fromEntries(ps.map((p) => [p.id, [...out[p.id]].sort()])) : null
}
/** Erstes Kind, dessen Merkmal bei diesem Erbgang mit keiner Genotypkombination der Eltern vereinbar ist. */
export function conflict(ps: Person[], mode: Mode): Person | undefined {
  const of = (p: Person) => genotypes(p.sex, mode).filter((g) => isIll(g, mode) === p.ill), by = new Map(ps.map((p) => [p.id, p]))
  return ps.find((p) => p.father && p.mother && !of(p).some((c) => of(by.get(p.father!)!).some((f) => of(by.get(p.mother!)!).some((m) => childOk(c, f, m)))))
}
