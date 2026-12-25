import { useMemo, useState } from 'react'
import { Icon } from '../design-system/Icon'
import { Readout, Seg } from '../design-system/ui'
import { Svg } from './Plot'

const EX: [string, string][] = [['Postleitzahl', '\\b\\d{5}\\b'], ['Uhrzeit', '\\b([01]\\d|2[0-3]):[0-5]\\d\\b'], ['Wörter mit „ung“', '\\w+ung\\b'], ['E-Mail (einfach)', '[\\w.]+@[\\w.]+\\.[a-z]{2,}']]
const TXT = 'Die Sitzung beginnt um 09:30 Uhr in 01067 Dresden.\nAnmeldung bis 24:15 an info@schule.example, Rückfragen um 17:05.\nUmleitung über 04109 Leipzig, Haus 123456.'
export function Regex() {
  const [re, setRe] = useState(EX[0][1]), [text, setText] = useState(TXT)
  const res = useMemo(() => {
    try {
      const r = new RegExp(re, 'gu'), out: { s: string; hit: boolean }[] = []; let last = 0, n = 0
      if (re) for (const m of text.matchAll(r)) { if (!m[0]) continue; out.push({ s: text.slice(last, m.index), hit: false }, { s: m[0], hit: true }); last = m.index + m[0].length; if (++n > 500) break }
      return { out: [...out, { s: text.slice(last), hit: false }], n }
    } catch { return { err: 'Das Muster ist noch nicht vollständig, zum Beispiel fehlt eine schließende Klammer.' } }
  }, [re, text])
  return (
    <div className="controls">
      <div className="row wrap" style={{ gap: 6 }}>{EX.map(([n, r]) => <button key={n} className="btn" aria-pressed={re === r} onClick={() => setRe(r)}>{n}</button>)}</div>
      <label className="small">Muster<input className="field" style={{ fontFamily: 'var(--mono)' }} value={re} onChange={(e) => setRe(e.target.value)} autoCapitalize="off" autoCorrect="off" spellCheck={false} /></label>
      <label className="small">Text<textarea className="field" value={text} onChange={(e) => setText(e.target.value)} spellCheck={false} /></label>
      {res.err ? <p className="notice" role="status">{res.err}</p> : <><p style={{ whiteSpace: 'pre-wrap', lineHeight: 1.9 }}>{res.out!.map((o, i) => (o.hit ? <mark key={i} style={{ background: 'color-mix(in srgb, var(--c) 24%, transparent)', color: 'inherit', borderRadius: 5, padding: '2px 3px' }}>{o.s}</mark> : o.s))}</p><p className="small" role="status">{res.n} Treffer</p></>}
    </div>
  )
}
type Step = { a: number[]; i: number; j: number; line: number; cmp: number; swp: number; done: number; note: string }
function bubble(a0: number[]): Step[] {
  const a = [...a0], out: Step[] = []; let cmp = 0, swp = 0
  const push = (i: number, j: number, line: number, note: string, done: number) => out.push({ a: [...a], i, j, line, cmp, swp, done, note })
  push(-1, -1, 0, 'Start mit unsortierter Liste', a.length)
  for (let i = 0; i < a.length - 1; i++) for (let j = 0; j < a.length - 1 - i; j++) {
    cmp++; push(j, j + 1, 3, `Ist ${a[j]} größer als ${a[j + 1]}? ${a[j] > a[j + 1] ? 'Ja.' : 'Nein, nichts tun.'}`, a.length - i)
    if (a[j] > a[j + 1]) { [a[j], a[j + 1]] = [a[j + 1], a[j]]; swp++; push(j, j + 1, 4, 'Tauschen', a.length - i) }
  }
  push(-1, -1, 5, 'Die Liste ist sortiert.', 0); return out
}
function select(a0: number[]): Step[] {
  const a = [...a0], out: Step[] = []; let cmp = 0, swp = 0
  const push = (i: number, j: number, line: number, note: string, done: number) => out.push({ a: [...a], i, j, line, cmp, swp, done: -done, note })
  push(-1, -1, 0, 'Start mit unsortierter Liste', 0)
  for (let i = 0; i < a.length - 1; i++) {
    let m = i
    for (let j = i + 1; j < a.length; j++) { cmp++; const less = a[j] < a[m]; push(m, j, 4, `Ist ${a[j]} kleiner als das bisherige Minimum ${a[m]}? ${less ? 'Ja, neues Minimum.' : 'Nein.'}`, i); if (less) m = j }
    if (m !== i) { [a[i], a[m]] = [a[m], a[i]]; swp++ } push(i, m, 6, `${a[i]} kommt an Position ${i}.`, i + 1)
  }
  push(-1, -1, 7, 'Die Liste ist sortiert.', a.length); return out
}
const CODE = { bubble: ['def bubblesort(a):', '    for i in range(len(a) - 1):', '        for j in range(len(a) - 1 - i):', '            if a[j] > a[j+1]:', '                a[j], a[j+1] = a[j+1], a[j]', '    return a'], select: ['def selectionsort(a):', '    for i in range(len(a) - 1):', '        m = i', '        for j in range(i + 1, len(a)):', '            if a[j] < a[m]:', '                m = j', '        a[i], a[m] = a[m], a[i]', '    return a'] }
export function Sorting() {
  const [k, setK] = useState<'bubble' | 'select'>('bubble'), [a, setA] = useState([5, 2, 8, 1, 9, 3]), [n, setN] = useState(0)
  const steps = useMemo(() => (k === 'bubble' ? bubble(a) : select(a)), [k, a]), s = steps[Math.min(n, steps.length - 1)], w = 600 / a.length
  return (
    <div className="body">
      <div><Svg viewBox="0 0 600 230" role="img" aria-label={'Liste ' + s.a.join(', ')}>{s.a.map((v, i) => { const on = i === s.i || i === s.j, ok = k === 'bubble' ? i >= s.done : i < -s.done; return <g key={i}><rect x={i * w + 8} width={w - 16} y={200 - v * 18} height={v * 18} rx={7} fill={on ? 'var(--s2)' : ok ? 'var(--s3)' : 'var(--c)'} opacity={on || ok ? 1 : 0.55} /><text x={i * w + w / 2} y={220} textAnchor="middle" className="strong" style={{ fontSize: 'calc(16px * var(--k, 1))' }}>{v}</text></g> })}</Svg>
        <pre style={{ margin: '0 18px 12px', font: '.86rem/1.7 var(--mono)', overflowX: 'auto' }}>{CODE[k].map((l, i) => <div key={i} style={{ background: i === s.line ? 'color-mix(in srgb, var(--s2) 24%, transparent)' : undefined, borderRadius: 5, padding: '0 6px' }}>{l}</div>)}</pre></div>
      <div className="controls">
        <Seg label="Verfahren" value={k} onChange={(v) => { setK(v); setN(0) }} options={[['bubble', 'Bubblesort'], ['select', 'Selectionsort']]} />
        <p role="status" style={{ minHeight: 52 }}>{s.note}</p>
        <div className="row"><button className="btn" disabled={n === 0} onClick={() => setN(n - 1)}>Zurück</button><button className="btn primary" disabled={n >= steps.length - 1} onClick={() => setN(n + 1)}>Nächster Schritt</button></div>
        <div className="row wrap"><button className="btn" onClick={() => setN(steps.length - 1)}>Zum Ende</button><button className="btn" onClick={() => { setA(Array.from({ length: 6 }, () => 1 + Math.floor(Math.random() * 9))); setN(0) }}><Icon n="reset" size={18} />Neue Liste</button></div>
        <Readout items={[['Schritt', `${n} von ${steps.length - 1}`], ['Vergleiche', String(s.cmp)], ['Vertauschungen', String(s.swp)]]} />
        <p className="small">Grün: Position ist endgültig. Orange: wird gerade betrachtet.</p>
      </div>
    </div>
  )
}
