import { describe, expect, it } from 'vitest'
import katex from 'katex'
import { drills, TOPICS, type Drill } from '../src/content/drills/partA'
import { checkAnswer } from '../src/content/parse'
import { seeded } from '../src/simulations/biology'

/** Kleiner Rechner für die Formeln im Aufgabentext. Er kennt den Generator nicht und prüft ihn dadurch unabhängig. */
function ev(tex: string, vars: Record<string, number> = {}): number {
  const s = tex.replace(/\$/g, '').replace(/\{,\}/g, '.').replace(/\\left|\\right|\\,|°|\s/g, '').replace(/\\cdot/g, '*')
  let i = 0
  const eat = (t: string) => (s.startsWith(t, i) ? ((i += t.length), true) : false)
  const need = (t: string) => { if (!eat(t)) throw new Error(`„${t}“ erwartet an Stelle ${i}: ${s}`) }
  const group = () => { need('{'); const v = sum(); need('}'); return v }
  const atom = (): number => {
    if (eat('(')) { const v = sum(); need(')'); return v }
    if (eat('\\frac')) { const a = group(); return a / group() }
    if (eat('\\sqrt')) return Math.sqrt(group())
    if (eat('\\pi')) return Math.PI
    if (eat('\\sin')) { need('('); const v = sum(); need(')'); return Math.sin(v) }
    const m = /^(\d+(?:\.\d+)?|[a-z])/.exec(s.slice(i))
    if (!m) throw new Error(`Unlesbar an Stelle ${i}: ${s}`)
    i += m[0].length
    if (/[a-z]/.test(m[0])) { if (!(m[0] in vars)) throw new Error('Variable ' + m[0]); return vars[m[0]] }
    return Number(m[0])
  }
  const pow = (): number => { const b = atom(); return eat('^') ? b ** (s[i] === '{' ? group() : /[a-z]/.test(s[i]) ? atom() : Number(s[i++])) : b }
  const factor = (): number => (eat('-') ? -factor() : pow())
  const product = (): number => {
    let v = factor()
    for (;;) {
      if (eat('*')) v *= factor()
      else if (eat(':')) v /= factor()
      else if (/^[a-z(\\]/.test(s.slice(i))) v *= pow()
      else return v
    }
  }
  function sum(): number { let v = product(); for (;;) { if (eat('+')) v += product(); else if (eat('-')) v -= product(); else return v } }
  const v = sum()
  if (i < s.length) throw new Error(`Rest „${s.slice(i)}“ in ${s}`)
  return v
}
const N = (s: string) => Number(s.replace(/[\s\u00a0]/g, '').replace(/−/g, '-').replace(',', '.'))
const X = [0.37, 1.3, 2.9, 4.1]
const near = (a: number, b: number) => Math.abs(a - b) < 1e-7 * Math.max(1, Math.abs(a), Math.abs(b))
/** Zwei Terme stimmen überein, wenn sie an mehreren Stellen denselben Wert haben. */
const same = (a: string, b: string, v = 'x') => X.every((x) => near(ev(a, { [v]: x }), ev(b, { [v]: x })))
const f = (tex: string) => (x: number) => ev(tex, { x })
const sides = (eq: string) => { const [l, r] = eq.split('='); return (x: number) => ev(l, { x }) - ev(r, { x }) }
/** Ganzzahlige Nullstellen durch Probieren. */
const roots = (g: (x: number) => number) => Array.from({ length: 401 }, (_, i) => i - 200).filter((x) => near(g(x), 0))
const only = (xs: number[]) => { if (xs.length !== 1) throw new Error('nicht eindeutig: ' + xs); return xs[0] }
const pair = (s: string) => /\((-?\d+)\\,\|\\,(-?\d+)\)/.exec(s)!.slice(1).map(Number)
const nums = (s: string) => (s.match(/-?\d+(?:,\d+)?/g) ?? []).map(N)
const comb = (faces: number, k: number): number[][] => (k ? comb(faces, k - 1).flatMap((c) => Array.from({ length: faces }, (_, i) => [...c, i + 1])) : [[]])

/** Zahl: gesuchtes Ergebnis. Funktion: Ist diese Antwortmöglichkeit richtig? */
type Expected = number | ((option: string) => boolean)
const SOLVERS: [RegExp, (...m: string[]) => Expected][] = [
  // Rechnen
  [/^Berechne (?:geschickt: )?(\$[^$]+\$)\./, (t) => ev(t)],
  [/^Berechne (?:geschickt: )?(\$[^$]+\$)$/, (t) => ev(t)],
  [/^(\d+) gleiche Maschinen brauchen für einen Auftrag (\d+) Stunden\. Wie viele Stunden brauchen (\d+) /, (m, t, e) => (+m * +t) / +e],
  // Prozente
  [/^Wie viel sind (\d+) % von (\d+) €/, (p, G) => (+p * +G) / 100],
  [/^Ein Preis wird um (\d+) % gesenkt und beträgt jetzt ([\d,\u00a0]+) €/, (p, W) => only(Array.from({ length: 2000 }, (_, i) => i).filter((G) => near(G - (G * +p) / 100, N(W))))],
  [/^Wie viel Prozent sind (\d+) von (\d+)\?/, (W, G) => (+W / +G) * 100],
  [/^Ein Preis wird um (\d+) % erhöht und danach um (\d+) % gesenkt/, (p, q) => { const end = 100 + +p - ((100 + +p) * +q) / 100; return (o) => near(end, o.includes('gleich') ? 100 : 100 + (o.includes('niedriger') ? -1 : 1) * nums(o)[0]) }],
  [/^Ein Wert (steigt|sinkt) um (\d+) %/, (w, p) => (w === 'steigt' ? 100 + +p : 100 - +p) / 100],
  // Potenzen
  [/^Schreibe (\$[^$]+\$) als/, (t) => ev(t)],
  [/^Vereinfache für \$a > 0\$: (.*)$/, (t) => (o) => same(t, o, 'a')],
  [/^Welche Schreibweise ist gleich (\$[^$]+\$)\?/, (t) => (o) => Math.abs(ev(o) / ev(t) - 1) < 1e-9],
  // Terme
  [/^(?:Multipliziere aus|Zerlege in Faktoren): (.*)$/, (t) => (o) => same(t, o)],
  [/^Vereinfache: (\$[^$]+\$)\. Welche Zahl steht ohne/, (t) => ev(t, { x: 0 })],
  // Gleichungen
  [/^Löse: \$(.*)\$\. Gib \$x\$ an/, (t) => only(roots(sides(t)))],
  [/^Löse \$(.*)\$\. Gib die \*\*größere\*\*/, (t) => { const r = roots(sides(t)); if (r.length !== 2) throw new Error(t); return r[1] }],
  [/^Löse das Gleichungssystem \$x \+ y = (-?\d+)\$ und \$2x - y = (-?\d+)\$/, (a, b) => only(Array.from({ length: 101 }, (_, i) => i - 50).filter((x) => 2 * x - (+a - x) === +b))],
  [/^Löse \$(\\sqrt.*)\$\.$/, (t) => only(Array.from({ length: 200 }, (_, i) => i - 50).filter((x) => near(sides(t)(x), 0)))],
  [/^Für welche \$x\$ gilt \$(.*) < (.*)\$\?/, (l, r) => (o) => { const [, rel, z] = /x ([<>]) (-?\d+)/.exec(o)!; return Array.from({ length: 81 }, (_, i) => i / 2 - 20).every((x) => ev(l, { x }) < ev(r) === (rel === '<' ? x < +z : x > +z)) }],
  [/^Wie viele reelle Lösungen hat \$(.*) = 0\$/, (t) => { const g = f(t), c = g(0), b = (g(1) - g(-1)) / 2, D = b * b - 4 * c; return (o) => o === (D < 0 ? 'keine' : D === 0 ? 'genau eine' : 'genau zwei') }],
  [/^Welche Lösungen hat \$(.*)\$\?/, (t) => { const r = roots(sides(t)).join(); return (o) => nums(o).sort((a, b) => a - b).join() === r }],
  // Funktionen
  [/^Gegeben ist \$f\(x\) = (.*)\$\. Bestimme die Nullstelle/, (t) => only(roots(f(t)))],
  [/^Eine Gerade geht durch \$A(.*)\$ und \$B(.*)\$\. Wie groß/, (A, B) => { const [a, b] = pair(A), [c, d] = pair(B); return (d - b) / (c - a) }],
  [/^Welchen Scheitelpunkt hat \$f\(x\) = (.*)\$\?/, (t) => (o) => { const [d, e] = pair(o), g = f(t); return near(g(d), e) && g(d - 1) > e && near(g(d - 1), g(d + 1)) }],
  [/^Welche Aussage gilt für \$f\(x\) = (.*)\$\?/, (t) => (o) => { const g = f(t); return o.includes('y-Achse') ? near(g(0), nums(o)[0]) : o.includes('x-Achse') ? near(g(nums(o)[0]), 0) : o.includes('Ursprung') ? near(g(0), 0) : o.includes('wachsend') ? g(1) > g(0) : g(1) < g(0) }],
  [/^Welche kleinste Periode hat \$f\(x\) = (.*)\$\?/, (t) => { const g = f(t); return (o) => { const p = ev(o), ok = (q: number) => X.every((x) => near(g(x), g(x + q))); return ok(p) && ![2, 3, 4, 5, 6].some((k) => ok(p / k)) } }],
  [/^Welche Asymptoten hat der Graph von \$f\(x\) = (.*)\$\?/, (t) => (o) => { const [a, b] = nums(o), g = f(t); return Math.abs(g(a + 1e-7)) > 1e6 && Math.abs(g(1e7) - b) < 1e-5 }],
  [/^Wie groß ist der größte Funktionswert von \$f\(x\) = (.*)\$\?/, (t) => Math.max(...Array.from({ length: 721 }, (_, i) => f(t)((i * Math.PI) / 360)))],
  [/^Ein Bestand von (\d+) (wächst|schrumpft) jedes Jahr um (\d+) %/, (A, w, p) => (o) => [1, 2].every((t) => { let B = +A; for (let i = 0; i < t; i++) B += ((w === 'wächst' ? 1 : -1) * B * +p) / 100; return near(ev(o.split('=')[1], { t }), B) })],
  [/^Welches Bogenmaß gehört zu (\d+)°/, (w) => (o) => near(ev(o), (+w * Math.PI) / 180)],
  // Geometrie
  [/^Ein rechtwinkliges Dreieck hat die Katheten (\d+) cm und (\d+) cm/, (a, b) => Math.hypot(+a, +b)],
  [/^Ein rechtwinkliges Dreieck hat die Hypotenuse (\d+) cm und eine Kathete (\d+) cm/, (c, a) => Math.sqrt((+c) ** 2 - (+a) ** 2)],
  [/^Im rechtwinkligen Dreieck .*\$a = (\d+)\$, \$b = (\d+)\$, \$c = (\d+)\$\. Welcher Bruch ist \$\\(sin|cos|tan)/, (a, b, c, k) => { if ((+a) ** 2 + (+b) ** 2 !== (+c) ** 2) throw new Error('nicht rechtwinklig'); return (o) => near(ev(o), Math[k as 'sin'](Math.atan2(+a, +b))) }],
  [/^Alle Kanten eines Quaders werden (ver\S+)\. Sein Volumen war (\d+)/, (w, V) => +V * (['', '', 'verdoppelt', 'verdreifacht', 'vervierfacht', 'verfünffacht'].indexOf(w)) ** 3],
  [/^In einem Dreieck ist \$\\alpha = (\d+)°\$ und \$\\beta = (\d+)°/, (a, b) => { const g = 180 - +a - +b; if (g <= 0) throw new Error('kein Dreieck'); return 180 - g }],
  [/\*\*Durchmesser\*\* (\d+) cm/, (d) => (o) => near(ev(o), (Math.PI * (+d) ** 2) / 4)],
  [/^Ein Zylinder hat das Volumen (\d+) cm³/, (V) => +V / 3],
  [/^Eine Pyramide hat das Volumen (\d+) cm³/, (V) => +V * 3],
  [/Durchmesser eines Kreises.*bei \$A\$ beträgt (\d+)°/, (a) => 180 - 90 - +a],
  [/^Ein Peripheriewinkel über einer Sehne beträgt (\d+)°/, (a) => +a * 2],
  [/^Ein Trapez hat die parallelen Seiten (\d+) cm und (\d+) cm und die Höhe (\d+) cm/, (a, c, h) => Math.min(+a, +c) * +h + (Math.abs(+a - +c) * +h) / 2],
  [/^Ein ([\d,]+) m hoher Stab wirft einen (\d+) m langen Schatten\. .* einen (\d+) m langen/, (s, l, L) => (N(s) / +l) * +L],
  // Einheiten
  [/^Rechne um: ([\d,]+) (\S+) in ([^.]+)\./, (v, a, b) => { const U: Record<string, number> = { 'm²': 1, 'cm²': 1e-4, 'm³': 1, 'dm³ (Liter)': 1e-3, 'cm³': 1e-6, 'mm³': 1e-9, 'km/h': 1000 / 3600, 'm/s': 1, h: 3600, s: 1 }; return (N(v) * U[a]) / U[b] }],
  [/Maßstab 1 : ([\d\u00a0]+) ist eine Strecke (\d+) cm/, (M, l) => (N(M) * +l) / 100 / 1000],
  [/^Schreibe (\d+) h (\d+) min als Dezimalzahl/, (h, m) => (+h * 60 + +m) / 60],
  // Daten und Zufall
  [/^Berechne das arithmetische Mittel von (.*)\.$/, (l) => { const x = l.split('; ').map(Number); return x.reduce((a, b) => a + b) / x.length }],
  [/^In einer Urne liegen (\d+) rote und (\d+) blaue Kugeln/, (a, b) => { const u = [...'r'.repeat(+a), ...'b'.repeat(+b)]; let g = 0, n = 0; u.forEach((x, i) => u.forEach((y, j) => { if (i !== j) { n++; if (x + y === 'rr') g++ } })); return g / n }],
  [/^Ein Würfel wird (\d)-mal geworfen/, (k) => { const c = comb(6, +k), p = c.filter((x) => x.includes(6)).length / c.length; return (o) => near(ev(o), p) }],
  [/^Bestimme den Median von (.*)\.$/, (l) => { const x = l.split('; ').map(Number); while (x.length > 2) { x.splice(x.indexOf(Math.min(...x)), 1); x.splice(x.indexOf(Math.max(...x)), 1) } return x.reduce((a, b) => a + b) / x.length }],
  [/^Das arithmetische Mittel von vier Zahlen ist (\d+)\. Drei davon sind (\d+), (\d+), (\d+)\./, (m, a, b, c) => only(Array.from({ length: 200 }, (_, i) => i - 50).filter((x) => (+a + +b + +c + x) / 4 === +m))],
  [/^Ein Menü besteht aus einer von (\d) Vorspeisen, einem von (\d) Hauptgerichten und einem von (\d)/, (a, b, c) => +a * +b * +c],
  [/^Eine faire Münze wird (\d)-mal geworfen\. .* für (\d)-mal Kopf/, (k) => 1 / comb(2, +k).length],
]
const solve = (q: string): Expected => {
  const hit = SOLVERS.flatMap(([re, fn]) => { const m = re.exec(q); return m ? [() => fn(...m.slice(1))] : [] })
  if (hit.length !== 1) throw new Error(`${hit.length} Rechenwege für: ${q}`)
  return hit[0]()
}
/** Schreibweisen, die ein Mensch nicht hinschreiben würde. */
const UGLY: [RegExp, string][] = [
  [/undefined|NaN|Infinity|null|\[object/, 'Programmrest'], [/[+-]\s*[+-]|\\cdot\s*[-+]/, 'zwei Zeichen hintereinander'], [/(?<![\d,}.])1[a-z](?![a-z])/, 'Faktor 1 ausgeschrieben'],
  [/(?<![\d,}.])0[a-z](?![a-z])/, 'Faktor 0 ausgeschrieben'], [/\\frac\{[^{}]*\}\{1\}/, 'Nenner 1'], [/(?<![a-z])\(\d+\)(?!\()/, 'überflüssige Klammer'], [/\^\{?1\}?(?!\d)/, 'Exponent 1'],
  [/\d[.,]\d{7,}/, 'zu viele Stellen'], [/ {2}|\s[.,?](?!\d)/, 'Leerzeichen'], [/-0(?![\d{,])/, 'minus null'], [/\d\.\d/, 'Punkt statt Komma'],
]
function check(d: Drill) {
  const texts = [d.q, d.solution, ...(d.answer.kind === 'wahl' ? d.answer.options.map((o) => o.text) : [])]
  for (const t of texts) {
    expect(t.length, d.q).toBeGreaterThan(0)
    expect((t.match(/\$/g) ?? []).length % 2, t).toBe(0)
    for (const m of t.matchAll(/\$([^$]+)\$/g)) katex.renderToString(m[1], { throwOnError: true, strict: (c: string) => (c === 'unicodeTextInMathMode' ? 'ignore' : 'error') })
    for (const [re, why] of UGLY) if (re.test(t)) throw new Error(`${why}: ${t}`)
  }
  const want = solve(d.q), a = d.answer
  if (a.kind === 'zahl') {
    if (typeof want !== 'number' || !Number.isFinite(want)) throw new Error('Zahl erwartet: ' + d.q)
    if (Math.abs(a.value - want) > 1e-6) throw new Error(`${d.q} Hinterlegt ${a.value}, berechnet ${want}`)
    // So wie ein Mensch das Ergebnis eintippt: mit Komma, höchstens sechs Stellen.
    const typed = String(Number(want.toFixed(6))).replace('.', ',')
    if (!checkAnswer(a, typed)) throw new Error(`Eingabe ${typed} abgelehnt: ${d.q}`)
    // Eine deutlich andere Zahl darf nicht durchgehen.
    if (checkAnswer(a, String(want * 1.1 + (want ? 0 : 1)).replace('.', ','))) throw new Error('Toleranz zu groß: ' + d.q)
    // Endet das Ergebnis nicht nach vier Stellen, muss die Aufgabe einen Bruch zulassen.
    if (Math.abs(want * 1e4 - Math.round(want * 1e4)) > 1e-6) expect(d.q).toMatch(/Bruch/)
  } else if (a.kind === 'wahl') {
    if (typeof want !== 'function') throw new Error('Auswahl erwartet: ' + d.q)
    expect(a.options.length, d.q).toBeGreaterThanOrEqual(3)
    expect(new Set(a.options.map((o) => o.text)).size, d.q).toBe(a.options.length)
    const ok = a.options.filter((o) => want(o.text))
    if (ok.length !== 1 || !ok[0].correct || a.options.filter((o) => o.correct).length !== 1) throw new Error(`${d.q} Richtig wären: ${ok.map((o) => o.text).join(' und ')}`)
    // Keine zwei Möglichkeiten mit demselben Wert.
    const values = a.options.flatMap((o) => { try { return [X.map((x) => ev(o.text.split('=').pop()!, { x, a: x, t: x })).map((v) => v.toPrecision(9)).join()] } catch { return [] } })
    if (values.length === a.options.length && !/Asymptoten/.test(d.q)) expect(new Set(values).size, d.q).toBe(values.length)
  } else throw new Error('Antwortart: ' + a.kind)
}

describe('Aufgabengenerator Teil A', () => {
  for (const [topic, gens] of Object.entries(TOPICS)) gens.forEach((gen, i) => {
    it(`${topic} ${i + 1}: Lösung unabhängig nachgerechnet`, () => {
      const seen = new Set<string>(), start = Object.keys(TOPICS).indexOf(topic) * 1e6 + i * 1e5
      for (let k = 0; k < 2500; k++) {
        const d = { topic, ...gen(seeded(start + k)) }, key = JSON.stringify(d)
        if (seen.has(d.q + (d.answer.kind === 'wahl' ? '' : key))) continue
        seen.add(d.q + (d.answer.kind === 'wahl' ? '' : key)); check(d)
      }
    }, 60_000)
  })
  it('stellt eine gemischte Serie zusammen und bleibt im gewählten Thema', () => {
    const s = drills(15, seeded(7))
    expect(s).toHaveLength(15); expect(new Set(s.map((d) => d.topic)).size).toBe(Object.keys(TOPICS).length)
    expect(drills(15, seeded(7))).toEqual(s)
    expect(drills(6, seeded(3), ['Einheiten']).every((d) => d.topic === 'Einheiten')).toBe(true)
    expect(new Set(drills(5, seeded(3), ['Funktionen']).map((d) => d.q)).size).toBe(5)
  })
})
