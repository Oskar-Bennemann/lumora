import { useMemo, useRef, useState } from 'react'
import { diceSums, loan, moments, sss } from '../simulations/math'
import { rad } from '../simulations/physics'
import { Icon } from '../design-system/Icon'
import { de, Readout, Seg, Slider, Toggle } from '../design-system/ui'
import { Curve, Plot, Svg } from './Plot'

const FN: Record<string, { n: string; f: (x: number) => number; tex: string }> = {
  sin: { n: 'Sinus', f: Math.sin, tex: 'sin(□)' }, exp: { n: 'Exponential', f: (x) => 2 ** x, tex: '2^□' }, quad: { n: 'Quadrat', f: (x) => x * x, tex: '(□)²' }, lin: { n: 'Linear', f: (x) => x, tex: '(□)' }, cub: { n: 'x³', f: (x) => x ** 3, tex: '(□)³' }, inv: { n: '1/x', f: (x) => 1 / x, tex: '1/(□)' }, wurzel: { n: 'Wurzel', f: Math.sqrt, tex: '√(□)' }, ln: { n: 'ln', f: Math.log, tex: 'ln(□)' },
}
export function Grapher({ params }: { params: Record<string, string> }) {
  const [k, setK] = useState(params.start && FN[params.start] ? params.start : 'sin')
  const [c, setC] = useState(1), [d, setD] = useState(1), [e, setE] = useState(0), [g, setG] = useState(0)
  const trig = k === 'sin', f = (x: number) => c * FN[k].f(d * x + e) + g
  const inner = (d === 1 ? '' : d === -1 ? '−' : de(d) + '·') + 'x' + (e ? (e > 0 ? ' + ' : ' − ') + de(Math.abs(e)) : '')
  const term = `f(x) = ${c === 1 ? '' : c === -1 ? '−' : de(c) + ' · '}${FN[k].tex.replace('□', inner)}${g ? (g > 0 ? ' + ' : ' − ') + de(Math.abs(g)) : ''}`
  const facts: [string, string][] = trig ? [['Amplitude |c|', de(Math.abs(c))], ['Kleinste Periode 2π/|d|', d ? de((2 * Math.PI) / Math.abs(d)) : 'keine'], ['Wertebereich', `[${de(g - Math.abs(c))}; ${de(g + Math.abs(c))}]`]]
    : k === 'quad' && c && d ? [['Scheitelpunkt', `(${de(-e / d)} | ${de(g)})`], ['Nullstellen', (() => { const q = -g / c; if (Math.abs(q) < 1e-9) return de(-e / d); return q < 0 ? 'keine' : `${de((-Math.sqrt(q) - e) / d)} und ${de((Math.sqrt(q) - e) / d)}` })()]]
      : k === 'exp' ? [['f(0)', de(f(0))], ['Asymptote', `y = ${de(g)}`]] : k === 'inv' && d ? [['Polstelle', `x = ${de(-e / d)}`], ['Asymptote', `y = ${de(g)}`]] : k === 'lin' ? [['Anstieg', de(c * d)], ['Schnitt mit y-Achse', de(f(0))]] : [['f(1)', Number.isFinite(f(1)) ? de(f(1)) : 'nicht definiert']]
  const only = params.nur?.split(',')
  return (
    <div className="body">
      <div><Plot label={'Graph von ' + term} x={trig ? [-2 * Math.PI, 2 * Math.PI] : [-6, 6]} y={[-5, 5]} xl="x" yl="y" h={430} nx={12} ny={10}>{(s) => <><Curve s={s} f={FN[k].f} color="var(--text-3)" dash="6 5" width={2} n={700} /><Curve s={s} f={f} n={700} width={3.2} /></>}</Plot><p style={{ padding: '0 18px 6px', fontWeight: 650 }} role="status">{term}</p></div>
      <div className="controls">
        <label className="small">Grundfunktion (gestrichelt)<select className="field" value={k} onChange={(x) => setK(x.target.value)}>{Object.entries(FN).filter(([n]) => !only || only.includes(n)).map(([n, v]) => <option key={n} value={n}>{v.n}</option>)}</select></label>
        <Slider label="c: Streckung in y-Richtung" value={c} min={-3} max={3} step={0.25} onChange={setC} />
        <Slider label="d: Stauchung in x-Richtung" value={d} min={-3} max={3} step={0.25} onChange={setD} />
        <Slider label="e: Verschiebung in x-Richtung (um −e/d)" value={e} min={-4} max={4} step={0.25} onChange={setE} />
        <Slider label="g: Verschiebung in y-Richtung" value={g} min={-4} max={4} step={0.25} onChange={setG} />
        <Readout items={facts} />
        <button className="btn" style={{ justifySelf: 'start' }} onClick={() => { setC(1); setD(1); setE(0); setG(0) }}><Icon n="reset" size={18} />Zurücksetzen</button>
      </div>
    </div>
  )
}
export function UnitCircle() {
  const [a, setA] = useState(50), [cos, setCos] = useState(true)
  const r = 120, ox = 150, oy = 170, x = Math.cos(rad(a)), y = Math.sin(rad(a)), gx = (d: number) => 320 + (d / 360) * 320
  const drag = (e: React.PointerEvent) => {
    if (e.type === 'pointermove' && !e.buttons) return
    const b = e.currentTarget.getBoundingClientRect(), px = ((e.clientX - b.left) / b.width) * 660, py = ((e.clientY - b.top) / b.height) * 362
    if (e.type === 'pointerdown') e.currentTarget.setPointerCapture(e.pointerId)
    setA(px < 300 ? Math.round((Math.atan2(oy - py, px - ox) * 180) / Math.PI + 360) % 360 : Math.round(Math.max(0, Math.min(360, ((px - 320) / 320) * 360))))
  }
  const path = (f: (r: number) => number) => Array.from({ length: 121 }, (_, i) => `${i ? 'L' : 'M'}${gx(i * 3)} ${oy - r * f(rad(i * 3))}`).join('')
  return (
    <div>
      <Svg style={{ touchAction: 'none' }} viewBox="0 0 660 362" role="img" aria-label="Einheitskreis und Sinuskurve" onPointerDown={drag} onPointerMove={drag}>
        <line x1={14} x2={286} y1={oy} y2={oy} stroke="var(--text-3)" /><line x1={ox} x2={ox} y1={34} y2={306} stroke="var(--text-3)" /><circle cx={ox} cy={oy} r={r} fill="none" stroke="var(--text-2)" strokeWidth={2} />
        <path d={`M${ox + 34} ${oy}A34 34 0 ${a > 180 ? 1 : 0} 0 ${ox + 34 * x} ${oy - 34 * y}`} fill="none" stroke="var(--c)" strokeWidth={3} />
        <line x1={ox} y1={oy} x2={ox + r * x} y2={oy - r * y} stroke="var(--text)" strokeWidth={2.5} /><line x1={ox + r * x} x2={ox + r * x} y1={oy} y2={oy - r * y} stroke="var(--s1)" strokeWidth={4} />{cos && <line x1={ox} x2={ox + r * x} y1={oy} y2={oy} stroke="var(--s2)" strokeWidth={4} />}
        <line x1={gx(0)} x2={gx(360)} y1={oy} y2={oy} stroke="var(--text-3)" />{[90, 180, 270, 360].map((d) => <g key={d}><line x1={gx(d)} x2={gx(d)} y1={oy - 5} y2={oy + 5} stroke="var(--text-3)" /><text x={gx(d) - (d === 360 ? 14 : 0)} y={oy + 156} textAnchor="middle">{d}°</text><text x={gx(d) - (d === 360 ? 14 : 0)} y={oy + 182} textAnchor="middle">{['π/2', 'π', '3π/2', '2π'][d / 90 - 1]}</text></g>)}
        <path d={path(Math.sin)} fill="none" stroke="var(--s1)" strokeWidth={2.8} />{cos && <path d={path(Math.cos)} fill="none" stroke="var(--s2)" strokeWidth={2.2} strokeDasharray="7 5" />}
        <line x1={ox + r * x} x2={gx(a)} y1={oy - r * y} y2={oy - r * y} stroke="var(--s1)" strokeDasharray="3 5" opacity={0.7} /><circle cx={gx(a)} cy={oy - r * y} r={6} fill="var(--s1)" /><circle cx={ox + r * x} cy={oy - r * y} r={11} fill="var(--c)" stroke="var(--surface)" strokeWidth={3} />
      </Svg>
      <div className="controls"><Slider label="Winkel α" value={a} min={0} max={360} step={1} unit="°" onChange={setA} /><Readout items={[['Bogenmaß', `${de(a / 180, 3)} · π`], ['sin α', de(y, 3)], ['cos α', de(x, 3)], ['tan α', Math.abs(x) < 1e-9 ? 'nicht definiert' : de(y / x, 3)]]} /><Toggle label="Kosinus zeigen" value={cos} onChange={setCos} /></div>
    </div>
  )
}
export function Triangle() {
  const [p, setP] = useState<[number, number][]>([[1, 1], [9, 1.5], [6.2, 6]])
  const hot = useRef(-1)
  const D = (i: number, j: number) => Math.hypot(p[i][0] - p[j][0], p[i][1] - p[j][1]), t = sss(D(1, 2), D(0, 2), D(0, 1))
  const S = 54, X = (v: number) => v * S, Y = (v: number) => 400 - v * S, name = ['A', 'B', 'C'], ang = [t.alpha, t.beta, t.gamma]
  const cx = (p[0][0] + p[1][0] + p[2][0]) / 3, cy = (p[0][1] + p[1][1] + p[2][1]) / 3
  const move = (e: React.PointerEvent<SVGSVGElement>) => {
    const b = e.currentTarget.getBoundingClientRect(), x = ((e.clientX - b.left) / b.width) * 600 / S, y = (400 - ((e.clientY - b.top) / b.height) * 400) / S
    if (e.type === 'pointerdown') { hot.current = p.reduce((m, q, i) => (Math.hypot(q[0] - x, q[1] - y) < Math.hypot(p[m][0] - x, p[m][1] - y) ? i : m), 0); if (Math.hypot(p[hot.current][0] - x, p[hot.current][1] - y) > 1.3) { hot.current = -1; return } e.currentTarget.setPointerCapture(e.pointerId) }
    if (hot.current < 0 || !e.buttons) return
    const n = p.map((q, i) => (i === hot.current ? [Math.round(Math.max(0.4, Math.min(10.7, x)) * 10) / 10, Math.round(Math.max(0.4, Math.min(7, y)) * 10) / 10] : q)) as [number, number][]
    if (Math.abs((n[1][0] - n[0][0]) * (n[2][1] - n[0][1]) - (n[1][1] - n[0][1]) * (n[2][0] - n[0][0])) > 2) setP(n)
  }
  const side = (i: number, j: number, l: string, v: number) => { const mx = (p[i][0] + p[j][0]) / 2, my = (p[i][1] + p[j][1]) / 2, k = 0.72 / Math.max(0.1, Math.hypot(mx - cx, my - cy)); return <text x={X(mx + (mx - cx) * k)} y={Y(my + (my - cy) * k) + 5} textAnchor="middle" className="strong" style={{ fontSize: 'calc(16px * var(--k, 1))' }}>{l} = {de(v)}</text> }
  const q = (s: number, w: number) => s / Math.sin(rad(w))
  return (
    <div className="body">
      <Svg style={{ touchAction: 'none' }} viewBox="0 0 600 400" role="img" aria-label="Verschiebbares Dreieck" onPointerDown={move} onPointerMove={move} onPointerUp={() => { hot.current = -1 }}>
        <polygon points={p.map((v) => `${X(v[0])},${Y(v[1])}`).join(' ')} fill="color-mix(in srgb, var(--c) 12%, transparent)" stroke="var(--c)" strokeWidth={3} strokeLinejoin="round" />
        {side(1, 2, 'a', t.a)}{side(0, 2, 'b', t.b)}{side(0, 1, 'c', t.c)}
        {p.map((v, i) => { const k = 0.95 / Math.hypot(cx - v[0], cy - v[1]); return <g key={i}><text x={X(v[0] + (cx - v[0]) * k)} y={Y(v[1] + (cy - v[1]) * k) + 5} textAnchor="middle">{de(ang[i], 1)}°</text><circle cx={X(v[0])} cy={Y(v[1])} r={15} fill="var(--c)" stroke="var(--surface)" strokeWidth={3} /><text x={X(v[0])} y={Y(v[1]) + 5} textAnchor="middle" style={{ fill: 'var(--surface)', fontWeight: 700 }}>{name[i]}</text></g> })}
      </Svg>
      <div className="controls">
        <b>Sinussatz: alle drei Quotienten sind gleich</b><Readout items={[['a / sin α', de(q(t.a, t.alpha))], ['b / sin β', de(q(t.b, t.beta))], ['c / sin γ', de(q(t.c, t.gamma))]]} />
        <b>Kosinussatz für a</b><Readout items={[['a²', de(t.a ** 2)], ['b² + c²', de(t.b ** 2 + t.c ** 2)], ['2bc · cos α', de(2 * t.b * t.c * Math.cos(rad(t.alpha)))]]} />
        <p className="small">Ziehe eine Ecke. Wird α = 90°, verschwindet der letzte Term und der Satz des Pythagoras bleibt übrig.</p>
        <Readout items={[['Flächeninhalt ½ · b · c · sin α', de(t.area)]]} />
      </div>
    </div>
  )
}
export function Dice() {
  const [n, setN] = useState(2), [cnt, setCnt] = useState<Record<number, number>>({})
  const d = useMemo(() => diceSums(n), [n]), m = moments(d), tot = Object.values(cnt).reduce((a, b) => a + b, 0), mean = tot ? Object.entries(cnt).reduce((s, [k, v]) => s + +k * v, 0) / tot : 0
  const roll = (N: number) => { const c = { ...cnt }; for (let i = 0; i < N; i++) { let s = 0; for (let j = 0; j < n; j++) s += 1 + Math.floor(Math.random() * 6); c[s] = (c[s] ?? 0) + 1 } setCnt(c) }
  const top = Math.max(...d.values(), ...(tot >= 30 ? Object.values(cnt).map((v) => v / tot) : [0])) * 1.15
  return (
    <div className="body">
      <Plot label="Verteilung der Augensumme" x={[n - 0.6, 6 * n + 0.6]} y={[0, top]} xl="Augensumme" yl="Wahrscheinlichkeit" h={360} nx={Math.min(12, 5 * n + 1)} grid={false}>{(s) => <>{[...d].map(([k, p]) => { const w = (s.X(1) - s.X(0)) * 0.76; return <g key={k}><rect x={s.X(k) - w / 2} width={w} y={s.Y(p)} height={s.Y(0) - s.Y(p)} rx={3} fill="color-mix(in srgb, var(--c) 32%, transparent)" />{tot > 0 && <circle cx={s.X(k)} cy={s.Y(Math.min((cnt[k] ?? 0) / tot, top))} r={5} fill="var(--s2)" />}</g> })}<line x1={s.X(m.mu)} x2={s.X(m.mu)} y1={0} y2={999} stroke="var(--c)" strokeWidth={2} strokeDasharray="6 5" /></>}</Plot>
      <div className="controls">
        <Slider label="Anzahl der Würfel" value={n} min={1} max={5} step={1} onChange={(v) => { setN(v); setCnt({}) }} />
        <div className="row wrap"><button className="btn primary" onClick={() => roll(10)}>10 Würfe</button><button className="btn" onClick={() => roll(1000)}>1000 Würfe</button><button className="btn" aria-label="Zurücksetzen" onClick={() => setCnt({})}><Icon n="reset" size={18} /></button></div>
        <Readout items={[['Erwartungswert', de(m.mu)], ['Standardabweichung', de(m.sigma)], ['Würfe', String(tot)], ['Mittelwert der Würfe', tot ? de(mean) : '–']]} />
        <p className="small">Balken: berechnete Wahrscheinlichkeit. Punkte: gewürfelte relative Häufigkeit.</p>
      </div>
    </div>
  )
}
export function Interest() {
  const [mode, setMode] = useState<'sparen' | 'kredit'>('sparen')
  const [K, setK] = useState(5000), [p, setP] = useState(4), [rate, setRate] = useState(800), n = 30
  const l = loan(K, p, rate), rest = [K, ...l.rows.map((r) => r.rest)], cost = l.rows.reduce((s, r) => s + r.interest, 0)
  const zz = (t: number) => K * (1 + p / 100) ** t, ez = (t: number) => K * (1 + (p / 100) * t)
  return (
    <div className="body">
      {mode === 'sparen' ? <Plot label="Kapital über der Zeit" x={[0, n]} y={[0, zz(n) * 1.05]} xl="Jahre" yl="Kapital in €" h={360}>{(s) => <><Curve s={s} f={zz} /><Curve s={s} f={ez} color="var(--s2)" dash="7 5" /></>}</Plot>
        : <Plot label="Restschuld über der Zeit" x={[0, l.never ? 10 : Math.max(5, l.rows.length)]} y={[0, K * 1.1]} xl="Jahre" yl="Restschuld in €" h={360}>{(s) => (l.never ? null : <polyline fill="none" stroke="var(--c)" strokeWidth={3} points={rest.map((r, i) => `${s.X(i)},${s.Y(r)}`).join(' ')} />)}</Plot>}
      <div className="controls">
        <Seg label="Modell" value={mode} onChange={setMode} options={[['sparen', 'Sparen'], ['kredit', 'Kredit tilgen']]} />
        <Slider label={mode === 'sparen' ? 'Startkapital' : 'Kreditsumme'} value={K} min={500} max={20000} step={500} unit="€" onChange={setK} /><Slider label="Zinssatz pro Jahr" value={p} min={0.5} max={12} step={0.5} unit="%" onChange={setP} />
        {mode === 'kredit' && <Slider label="Rate pro Jahr" value={rate} min={100} max={5000} step={100} unit="€" onChange={setRate} />}
        {mode === 'sparen' ? <Readout items={[['Mit Zinseszins, 30 Jahre', de(zz(n), 0) + ' €'], ['Ohne Zinseszins', de(ez(n), 0) + ' €'], ['Verdopplung nach', de(Math.log(2) / Math.log(1 + p / 100), 1) + ' Jahren']]} /> : l.never ? <p className="notice bad" role="status">Die Rate deckt nicht einmal die Zinsen ({de((K * p) / 100, 0)} € im ersten Jahr). Die Schuld wird nie kleiner.</p> : <Readout items={[['Laufzeit', l.rows.length + ' Jahre'], ['Zinsen insgesamt', de(cost, 0) + ' €'], ['Zinsen im 1. Jahr', de(l.rows[0].interest, 0) + ' €'], ['Tilgung im 1. Jahr', de(l.rows[0].repay, 0) + ' €']]} />}
        <p className="small">{mode === 'sparen' ? 'Durchgezogen: mit Zinseszins (exponentiell). Gestrichelt: ohne Zinseszins (linear).' : 'Die Rate bleibt gleich. Mit sinkender Restschuld fällt der Zinsanteil, und die Tilgung wächst.'}</p>
      </div>
    </div>
  )
}
