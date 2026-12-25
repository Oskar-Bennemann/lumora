/** Physikalische Berechnungen. Einheiten: SI, Winkel in Grad, sofern nicht anders genannt. */
export const G_ERDE = 9.81
export const rad = (d: number) => (d * Math.PI) / 180
export const deg = (r: number) => (r * 180) / Math.PI

export function incline(m: number, alpha: number, mu: number) {
  const FG = m * G_ERDE
  const FN = FG * Math.cos(rad(alpha))
  const FH = FG * Math.sin(rad(alpha))
  const FRmax = mu * FN
  const slides = FH > FRmax
  const FR = slides ? FRmax : FH
  return { FG, FN, FH, FR, a: (FH - FR) / m, slides }
}
/** v in km/h, tr Reaktionszeit, a Bremsverzögerung. */
export function braking(vKmh: number, tr: number, a: number) {
  const v = vKmh / 3.6
  const sr = v * tr
  const sb = (v * v) / (2 * a)
  return { v, sr, sb, total: sr + sb, tb: v / a, rule: { sr: (vKmh / 10) * 3, sb: (vKmh / 10) ** 2 } }
}
export const pendulumT = (l: number, g = G_ERDE) => 2 * Math.PI * Math.sqrt(l / g)
export const springT = (m: number, D: number) => 2 * Math.PI * Math.sqrt(m / D)
/** Auslenkung einer gedämpften Schwingung, Start bei y = A. delta: Abklingkonstante in 1/s. */
export function damped(A: number, T: number, delta: number, t: number) {
  const w0 = (2 * Math.PI) / T
  const w = Math.sqrt(Math.max(w0 * w0 - delta * delta, 1e-6))
  return A * Math.exp(-delta * t) * (Math.cos(w * t) + (delta / w) * Math.sin(w * t))
}
/** Verhältnis der Amplitude zur statischen Auslenkung bei Anregung mit f. */
export function resonance(f: number, f0: number, delta: number) {
  const w = 2 * Math.PI * f, w0 = 2 * Math.PI * f0
  return (w0 * w0) / Math.sqrt((w0 * w0 - w * w) ** 2 + (2 * delta * w) ** 2)
}
export const wave = (A: number, lambda: number, f: number, s: number, t: number, phase = 0) => A * Math.sin(2 * Math.PI * (f * t - s / lambda) + phase)
/** Brechung: null bedeutet Totalreflexion. */
export function refract(alpha: number, n1: number, n2: number): number | null {
  const s = (n1 / n2) * Math.sin(rad(alpha))
  return s > 1 ? null : deg(Math.asin(s))
}
export const criticalAngle = (n1: number, n2: number) => (n1 > n2 ? deg(Math.asin(n2 / n1)) : null)
/** Lage des k-ten Maximums auf dem Schirm in m, null wenn nicht vorhanden. */
export function maximum(k: number, lambda: number, b: number, e: number): number | null {
  const s = (k * lambda) / b
  return s >= 1 ? null : e * Math.tan(Math.asin(s))
}
/** Relative Intensität hinter N Spalten (Abstand b, Spaltbreite w). */
export function slits(x: number, e: number, lambda: number, b: number, w: number, N: number) {
  const s = x / Math.hypot(x, e)
  const be = (Math.PI * w * s) / lambda, de = (Math.PI * b * s) / lambda
  const single = Math.abs(be) < 1e-9 ? 1 : (Math.sin(be) / be) ** 2
  const d = Math.sin(de)
  const multi = Math.abs(d) < 1e-9 ? 1 : (Math.sin(N * de) / (N * d)) ** 2
  return single * multi
}
/** Näherung der Spektralfarbe für 380 bis 750 nm. */
export function wavelengthColor(nm: number) {
  let r = 0, g = 0, b = 0
  if (nm < 440) { r = (440 - nm) / 60; b = 1 } else if (nm < 490) { g = (nm - 440) / 50; b = 1 }
  else if (nm < 510) { g = 1; b = (510 - nm) / 20 } else if (nm < 580) { r = (nm - 510) / 70; g = 1 }
  else if (nm < 645) { r = 1; g = (645 - nm) / 65 } else r = 1
  const f = nm < 420 ? 0.35 + (0.65 * (nm - 380)) / 40 : nm > 700 ? 0.35 + (0.65 * (750 - nm)) / 50 : 1
  return `rgb(${[r, g, b].map((c) => Math.round(255 * (c * f) ** 0.8)).join(' ')})`
}
/** Kepler-Gleichung nach Newton. M: mittlere Anomalie (rad). Liefert x, y in Einheiten der großen Halbachse, Sonne im Ursprung. */
export function kepler(M: number, e: number) {
  let E = M
  for (let i = 0; i < 12; i++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E))
  return { x: Math.cos(E) - e, y: Math.sqrt(1 - e * e) * Math.sin(E) }
}
/** Sternradius in Sonnenradien aus Leuchtkraft (L☉) und Temperatur (K). */
export const starRadius = (L: number, T: number) => Math.sqrt(L) * (5772 / T) ** 2

/** Abbildung an der Sammellinse, alle Längen in derselben Einheit. b < 0 bedeutet virtuelles Bild, null: kein Bild. */
export function lens(g: number, f: number, G: number): { b: number; B: number } | null {
  if (Math.abs(g - f) < 1e-9) return null
  const b = 1 / (1 / f - 1 / g)
  return { b, B: (G * b) / g }
}
/** Richtung zu einem Stern oder zur Sonne: Breite, Deklination, Stundenwinkel in Grad (0 = Süden). */
export function skyDirection(lat: number, dec: number, hour: number) {
  const p = rad(lat), d = rad(dec), H = rad(hour)
  const up = Math.sin(p) * Math.sin(d) + Math.cos(p) * Math.cos(d) * Math.cos(H)
  const north = Math.cos(p) * Math.sin(d) - Math.sin(p) * Math.cos(d) * Math.cos(H), east = -Math.cos(d) * Math.sin(H)
  return { up, north, east, altitude: deg(Math.asin(Math.max(-1, Math.min(1, up)))), azimuth: (deg(Math.atan2(east, north)) + 360) % 360 }
}
/** Tageslänge in Stunden ohne Lichtbrechung in der Atmosphäre. */
export function dayLength(lat: number, dec: number) {
  const c = -Math.tan(rad(lat)) * Math.tan(rad(dec))
  return c <= -1 ? 24 : c >= 1 ? 0 : (2 * deg(Math.acos(c))) / 15
}
/** Bahngeschwindigkeit um die Sonne in km/s, Längen in AE. */
export const orbitSpeed = (r: number, a: number) => 29.785 * Math.sqrt(2 / r - 1 / a)
