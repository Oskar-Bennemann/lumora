import { describe, expect, it } from 'vitest'
import * as P from '../src/simulations/physics'
import * as C from '../src/simulations/chemistry'
import * as B from '../src/simulations/biology'
import * as M from '../src/simulations/math'

describe('Physik', () => {
  it('geneigte Ebene: Kräftezerlegung und Haften', () => {
    const f = P.incline(2, 30, 0)
    expect(f.FH).toBeCloseTo(9.81); expect(f.a).toBeCloseTo(4.905)
    expect(Math.hypot(f.FN, f.FH)).toBeCloseTo(f.FG)
    expect(P.incline(2, 10, 0.5)).toMatchObject({ slides: false, a: 0 })
  })
  it('Bremsweg vervierfacht sich bei doppelter Geschwindigkeit', () => {
    const a = P.braking(50, 1, 8), b = P.braking(100, 1, 8)
    expect(a.sb).toBeCloseTo(12.06, 2); expect(b.sb / a.sb).toBeCloseTo(4); expect(b.sr / a.sr).toBeCloseTo(2)
    expect(a.rule).toEqual({ sr: 15, sb: 25 })
  })
  it('Pendel und Feder', () => {
    expect(P.pendulumT(1)).toBeCloseTo(2.006, 3); expect(P.springT(0.5, 20)).toBeCloseTo(0.9935, 4)
    expect(P.pendulumT(4) / P.pendulumT(1)).toBeCloseTo(2)
  })
  it('gedämpfte Schwingung erfüllt die Bewegungsgleichung', () => {
    const y = (t: number) => P.damped(1, 2, 0.3, t), h = 1e-4, w0 = Math.PI
    for (const t of [0.3, 1.1, 2.7]) {
      const v = (y(t + h) - y(t - h)) / (2 * h), a = (y(t + h) - 2 * y(t) + y(t - h)) / h ** 2
      expect(a + 0.6 * v + w0 * w0 * y(t)).toBeCloseTo(0, 4)
    }
  })
  it('Resonanz nahe der Eigenfrequenz', () => {
    expect(P.resonance(0.001, 1, 0.3)).toBeCloseTo(1, 3)
    expect(P.resonance(1, 1, 0.3)).toBeGreaterThan(P.resonance(0.7, 1, 0.3)); expect(P.resonance(1, 1, 0.3)).toBeGreaterThan(P.resonance(1.3, 1, 0.3))
  })
  it('Brechung und Totalreflexion', () => {
    expect(P.refract(45, 1, 1.5)).toBeCloseTo(28.13, 2); expect(P.refract(50, 1.5, 1)).toBeNull()
    expect(P.criticalAngle(1.5, 1)).toBeCloseTo(41.81, 2); expect(P.criticalAngle(1, 1.5)).toBeNull()
  })
  it('Doppelspalt: Maxima liegen dort, wo die Formel sie vorhersagt', () => {
    const l = 633e-9, b = 2.5e-4, e = 2, x1 = P.maximum(1, l, b, e)!
    expect(x1).toBeCloseTo(5.064e-3, 5)
    const I = (x: number) => P.slits(x, e, l, b, 1e-6, 2)
    expect(I(x1)).toBeGreaterThan(0.99); expect(I(x1 / 2)).toBeLessThan(0.01)
  })
  it('Kepler: Ellipse mit Sonne im Brennpunkt', () => {
    const p = P.kepler(0, 0.2), a = P.kepler(Math.PI, 0.2)
    expect(p.x).toBeCloseTo(0.8); expect(a.x).toBeCloseTo(-1.2)
    for (const m of [0.5, 2, 4]) { const q = P.kepler(m, 0.2); expect(Math.hypot(q.x, q.y) + Math.hypot(q.x + 0.4, q.y)).toBeCloseTo(2) }
  })
  it('Sternradien', () => { expect(P.starRadius(1, 5772)).toBeCloseTo(1); expect(P.starRadius(0.0017, 9000)).toBeLessThan(0.02) })
})
describe('Chemie', () => {
  it('Titration starker Säure', () => {
    expect(C.titrationPH(0.1, 20, 0.1, 0, null)).toBeCloseTo(1, 2); expect(C.titrationPH(0.1, 20, 0.1, 20, null)).toBeCloseTo(7, 2)
    expect(C.titrationPH(0.1, 20, 0.1, 40, null)).toBeCloseTo(12.52, 2)
  })
  it('Titration Essigsäure: Start, Halbäquivalenz, Äquivalenz', () => {
    const K = 10 ** -4.76
    expect(C.titrationPH(0.1, 20, 0.1, 0, K)).toBeCloseTo(2.88, 1); expect(C.titrationPH(0.1, 20, 0.1, 10, K)).toBeCloseTo(4.76, 1); expect(C.titrationPH(0.1, 20, 0.1, 20, K)).toBeCloseTo(8.73, 1)
  })
  it('Leitfähigkeit hat am Äquivalenzpunkt ihr Minimum', () => {
    const k = (v: number) => C.titrationKappa(0.1, 20, 0.1, v, null)
    expect(k(20)).toBeLessThan(k(18)); expect(k(20)).toBeLessThan(k(22))
  })
  it('Estergleichgewicht: 1 mol + 1 mol bei K = 4 ergibt 2/3 mol Ester', () => {
    const m = { acid: 1, alcohol: 1, ester: 0, water: 0 }
    expect(C.esterEquilibrium(m, 4).ester).toBeCloseTo(2 / 3)
    expect(C.esterEquilibrium({ ...m, alcohol: 3 }, 4).ester).toBeGreaterThan(0.9)
    const end = C.esterCourse(m, 4, 1, 12).at(-1)!
    expect(end.mix.ester).toBeCloseTo(2 / 3, 2); expect(end.hin).toBeCloseTo(end.rueck, 3)
    const back = C.esterCourse({ acid: 0, alcohol: 0, ester: 1, water: 1 }, 4, 1, 12).at(-1)!
    expect(back.mix.ester).toBeCloseTo(2 / 3, 2)
  })
})
describe('Biologie', () => {
  it('Kreuzungen', () => { expect(B.cross('Aa', 'Aa')).toEqual({ AA: 0.25, Aa: 0.5, aa: 0.25 }); expect(B.cross('AA', 'aa')).toEqual({ Aa: 1 }) })
  it('genetischer Code', () => {
    expect(['AUG', 'UGG', 'UAA', 'UAG', 'UGA', 'GAG', 'GUG', 'UUU', 'GGC', 'AAA', 'CAU', 'AGA'].map(B.codon)).toEqual(['Met', 'Trp', 'Stopp', 'Stopp', 'Stopp', 'Glu', 'Val', 'Phe', 'Gly', 'Lys', 'His', 'Arg'])
    expect(B.translate(B.transcribe('TACCACGTGAACTGAGGACTCATT'))).toEqual(['Met', 'Val', 'His', 'Leu', 'Thr', 'Pro', 'Glu'])
  })
  it('Selektion begünstigt das besser getarnte Allel', () => {
    let p = 0.1; const r = B.seeded(1)
    for (let i = 0; i < 40; i++) p = B.selectionStep(p, 0.9, 0.4, 500, r)
    expect(p).toBeGreaterThan(0.7)
  })
})
describe('Mathematik', () => {
  it('Dreiecke', () => {
    const t = M.sas(3, 4, 90); expect(t.a).toBeCloseTo(5); expect(t.area).toBeCloseTo(6)
    expect(t.a / Math.sin(P.rad(t.alpha))).toBeCloseTo(t.b / Math.sin(P.rad(t.beta)))
    expect(M.ssaAngles(5, 7, 30).length).toBe(2); expect(M.ssaAngles(8, 5, 30).length).toBe(1); expect(M.ssaAngles(2, 7, 30).length).toBe(0)
  })
  it('Körper', () => { expect(M.SOLIDS.kugel.V(3)).toBeCloseTo(113.1, 1); expect(M.SOLIDS.pyramide.O(6, 4)).toBeCloseTo(96); expect(M.SOLIDS.kegel.O(3, 4)).toBeCloseTo(24 * Math.PI) })
  it('Würfelsummen', () => { const d = M.diceSums(2); expect(d.get(7)).toBeCloseTo(1 / 6); expect(M.moments(d).mu).toBeCloseTo(7); expect(M.moments(M.diceSums(1)).variance).toBeCloseTo(35 / 12) })
  it('Tilgung', () => {
    const l = M.loan(10000, 5, 2000); expect(l.rows[0]).toMatchObject({ interest: 500, repay: 1500, rest: 8500 }); expect(l.rows.at(-1)!.rest).toBeCloseTo(0)
    expect(l.rows.reduce((s, r) => s + r.repay, 0)).toBeCloseTo(10000); expect(M.loan(10000, 5, 400).never).toBe(true)
  })
})

describe('Ergänzende Modelle', () => {
  it('Linsengleichung: Sonderfälle', () => {
    expect(P.lens(20, 10, 4)).toEqual({ b: expect.closeTo(20), B: expect.closeTo(4) })
    expect(P.lens(10, 10, 4)).toBeNull(); expect(P.lens(5, 10, 4)!.b).toBeCloseTo(-10); expect(P.lens(30, 10, 3)!.B).toBeCloseTo(1.5)
  })
  it('Himmelskugel: Mittagshöhe 90° − φ + δ, Polarstern in Höhe φ, Aufgang im Osten', () => {
    expect(P.skyDirection(51, 23.44, 0)).toMatchObject({ altitude: expect.closeTo(62.44), azimuth: expect.closeTo(180) })
    expect(P.skyDirection(51, 90, 77).altitude).toBeCloseTo(51)
    expect(P.skyDirection(51, 0, -90)).toMatchObject({ altitude: expect.closeTo(0), azimuth: expect.closeTo(90) })
    expect(P.dayLength(51, 0)).toBeCloseTo(12); expect(P.dayLength(51, 23.44)).toBeCloseTo(16.2, 0); expect(P.dayLength(80, 23.44)).toBe(24); expect(P.dayLength(51, 23.44) + P.dayLength(51, -23.44)).toBeCloseTo(24)
  })
  it('Kepler: gleiche Flächen in gleichen Zeiten, Drehimpulserhaltung', () => {
    const area = (m0: number, e: number) => { let A = 0; for (let i = 0; i < 400; i++) { const a = P.kepler(m0 + (0.5 * i) / 400, e), b = P.kepler(m0 + (0.5 * (i + 1)) / 400, e); A += Math.abs(a.x * b.y - a.y * b.x) / 2 } return A }
    for (const e of [0.1, 0.5, 0.7]) expect(area(0, e)).toBeCloseTo(area(Math.PI - 0.25, e), 4)
    expect(P.orbitSpeed(1, 1)).toBeCloseTo(29.785); expect(P.orbitSpeed(0.5, 1) * 0.5).toBeCloseTo(P.orbitSpeed(1.5, 1) * 1.5)
  })
  it('Stammbaum: Eltern-Kind-Regeln', () => {
    const fam = (f: boolean, m: boolean, k: boolean, sex: 'm' | 'w'): B.Person[] => [{ id: 'f', sex: 'm', ill: f }, { id: 'm', sex: 'w', ill: m }, { id: 'k', sex, ill: k, father: 'f', mother: 'm' }]
    const a = fam(false, false, true, 'w')
    expect(B.pedigree(a, 'AR')).toEqual({ f: ['Aa'], m: ['Aa'], k: ['aa'] }); expect(B.pedigree(a, 'AD')).toBeNull(); expect(B.pedigree(a, 'XR')).toBeNull(); expect(B.conflict(a, 'XR')?.id).toBe('k')
    expect(B.pedigree(fam(true, true, false, 'm'), 'AR')).toBeNull(); expect(B.pedigree(fam(true, true, false, 'm'), 'AD')).toEqual({ f: ['Aa'], m: ['Aa'], k: ['aa'] })
    expect(B.pedigree(fam(false, false, true, 'm'), 'XR')).toEqual({ f: ['AY'], m: ['Aa'], k: ['aY'] })
  })
})
