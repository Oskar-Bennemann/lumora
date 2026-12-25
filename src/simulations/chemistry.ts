/** Säure-Base-Titration einwertiger Säuren mit Natronlauge, 25 °C. Volumina in ml, Konzentrationen in mol/l. */
export const KW = 1e-14
export function titrationPH(cA: number, vA: number, cB: number, vB: number, Ka: number | null) {
  const V = vA + vB
  const ca = (cA * vA) / V, na = (cB * vB) / V
  // Ladungsbilanz: [Na+] + [H+] = [OH-] + [A-]; streng monoton in [H+], daher Intervallhalbierung.
  let lo = -1, hi = 15
  for (let i = 0; i < 60; i++) {
    const p = (lo + hi) / 2, h = 10 ** -p
    const a = Ka === null ? ca : (ca * Ka) / (Ka + h)
    if (na + h - KW / h - a > 0) lo = p
    else hi = p
  }
  return (lo + hi) / 2
}
/** Leitfähigkeit in mS/cm aus molaren Grenzleitfähigkeiten (S·cm²/mol): H+ 350, Na+ 50, OH- 199, Cl- 76, Ac- 41. */
export function titrationKappa(cA: number, vA: number, cB: number, vB: number, Ka: number | null) {
  const V = vA + vB, h = 10 ** -titrationPH(cA, vA, cB, vB, Ka), ca = (cA * vA) / V
  const a = Ka === null ? ca : (ca * Ka) / (Ka + h)
  return h * 350 + ((cB * vB) / V) * 50 + (KW / h) * 199 + a * (Ka === null ? 76 : 41)
}
export const equivalence = (cA: number, vA: number, cB: number) => (cA * vA) / cB

export interface Mix { acid: number; alcohol: number; ester: number; water: number }
/** Gleichgewicht Säure + Alkohol ⇌ Ester + Wasser: Umsatz x mit (E+x)(W+x) = K(S−x)(A−x). */
export function esterEquilibrium(m: Mix, K: number): Mix {
  let lo = -Math.min(m.ester, m.water), hi = Math.min(m.acid, m.alcohol)
  for (let i = 0; i < 80; i++) {
    const x = (lo + hi) / 2
    if ((m.ester + x) * (m.water + x) < K * (m.acid - x) * (m.alcohol - x)) lo = x
    else hi = x
  }
  const x = (lo + hi) / 2
  return { acid: m.acid - x, alcohol: m.alcohol - x, ester: m.ester + x, water: m.water + x }
}
/** Zeitverlauf mit Geschwindigkeitsgesetz 2. Ordnung; k in 1/(mol·Zeit), kleine Euler-Schritte. */
export function esterCourse(m: Mix, K: number, k: number, tEnd: number, n = 160): { t: number; mix: Mix; hin: number; rueck: number }[] {
  const out: { t: number; mix: Mix; hin: number; rueck: number }[] = []
  let c = { ...m }
  const sub = 40, dt = tEnd / n / sub
  for (let i = 0; i <= n; i++) {
    out.push({ t: (i * tEnd) / n, mix: { ...c }, hin: k * c.acid * c.alcohol, rueck: (k / K) * c.ester * c.water })
    for (let j = 0; j < sub; j++) {
      const r = (k * c.acid * c.alcohol - (k / K) * c.ester * c.water) * dt
      c = { acid: c.acid - r, alcohol: c.alcohol - r, ester: c.ester + r, water: c.water + r }
    }
  }
  return out
}
