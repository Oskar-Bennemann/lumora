import { useState } from 'react'
import { braking, damped, incline, pendulumT, rad, resonance, springT, wave } from '../simulations/physics'
import { Icon } from '../design-system/Icon'
import { de, Readout, Seg, Slider, Toggle } from '../design-system/ui'
import { Arrow, Curve, Plot, useClock, Svg } from './Plot'

const Play = ({ c }: { c: { on: boolean; setOn: (v: boolean) => void; setT: (v: number) => void } }) => <div className="row"><button className="btn" onClick={() => c.setOn(!c.on)}><Icon n={c.on ? 'pause' : 'play'} size={18} />{c.on ? 'Anhalten' : 'Abspielen'}</button><button className="btn" aria-label="Von vorn" onClick={() => c.setT(0)}><Icon n="reset" size={18} /></button></div>

export function Incline() {
  const [al, setA] = useState(25), [m, setM] = useState(3), [mu, setMu] = useState(0.2), [comp, setComp] = useState(true)
  const f = incline(m, al, mu), k = 170 / (5 * 9.81)
  const a = rad(al), len = Math.min(480, 330 / Math.max(0.01, Math.sin(rad(al)))), x0 = 70, y0 = 372
  const ex = Math.cos(a), ey = -Math.sin(a), px = x0 + ex * len * 0.56, py = y0 + ey * len * 0.56, cy0 = py
  const top = Math.max(0, Math.min(130, y0 + ey * len - 60, cy0 - 110))
  const nx = ey, ny = -ex, cx = px + nx * 26, cy = py + ny * 26
  return (
    <div className="body">
      <Svg viewBox={`0 ${top} 600 ${410 - top}`} role="img" aria-label="Kräfte auf einen Körper an der geneigten Ebene">
        <path d={`M${x0} ${y0}L${x0 + ex * len} ${y0 + ey * len}L${x0 + ex * len} ${y0}Z`} fill="var(--surface-2)" stroke="var(--text-3)" strokeWidth={2} />
        <path d={`M${x0 + 62} ${y0}A62 62 0 0 0 ${x0 + 62 * ex} ${y0 + 62 * ey}`} fill="none" stroke="var(--text-2)" strokeWidth={2} /><text x={x0 + 72} y={y0 - 9} className="strong">α = {al}°</text>
        <rect x={-32} y={-24} width={64} height={48} rx={6} transform={`translate(${cx} ${cy}) rotate(${-al})`} fill="color-mix(in srgb, var(--c) 22%, var(--surface))" stroke="var(--c)" strokeWidth={2} />
        {comp && <g stroke="var(--text-3)" strokeDasharray="5 5" strokeWidth={1.5}><line x1={cx - ex * f.FH * k} y1={cy - ey * f.FH * k} x2={cx} y2={cy + f.FG * k} /><line x1={cx - nx * f.FN * k} y1={cy - ny * f.FN * k} x2={cx} y2={cy + f.FG * k} /></g>}
        <Arrow x1={cx} y1={cy} x2={cx} y2={cy + f.FG * k} color="var(--text)" label="F_G" />
        {comp && <><Arrow x1={cx} y1={cy} x2={cx - ex * f.FH * k} y2={cy - ey * f.FH * k} color="var(--s2)" label="F_H" dx={-34} dy={18} /><Arrow x1={cx} y1={cy} x2={cx - nx * f.FN * k} y2={cy - ny * f.FN * k} color="var(--s4)" label="F_N" /></>}
        <Arrow x1={cx} y1={cy} x2={cx + ex * f.FR * k} y2={cy + ey * f.FR * k} color="var(--s3)" label="F_R" dy={-12} />
      </Svg>
      <div className="controls">
        <Slider label="Neigungswinkel α" value={al} min={0} max={60} step={1} unit="°" onChange={setA} />
        <Slider label="Masse m" value={m} min={0.5} max={5} step={0.5} unit="kg" onChange={setM} />
        <Slider label="Reibungszahl μ" value={mu} min={0} max={1} step={0.05} onChange={setMu} />
        <Readout items={[['Gewichtskraft F_G', de(f.FG, 1) + ' N'], ['Hangabtriebskraft F_H', de(f.FH, 1) + ' N'], ['Normalkraft F_N', de(f.FN, 1) + ' N'], ['Reibungskraft F_R', de(f.FR, 1) + ' N']]} />
        <p role="status"><b>{f.slides ? `Der Körper gleitet mit a = ${de(f.a, 2)} m/s².` : 'Der Körper bleibt liegen.'}</b> <span className="small">Vereinfacht: Haft- und Gleitreibungszahl sind gleich.</span></p>
        <Toggle label="Zerlegung zeigen" value={comp} onChange={setComp} />
      </div>
    </div>
  )
}
const ROADS: Record<string, [string, number]> = { trocken: ['Trocken', 8], nass: ['Nass', 5.5], schnee: ['Schnee', 2], eis: ['Eis', 1] }
export function Braking() {
  const [v, setV] = useState(50), [tr, setTr] = useState(1), [r, setR] = useState('trocken')
  const a = ROADS[r][1], b = braking(v, tr, a), span = Math.max(60, Math.ceil(b.total / 20) * 20), vmax = Math.ceil(b.v / 5) * 5 + 5
  return (
    <div className="body">
      <div>
        <Svg viewBox="0 0 640 104" role="img" aria-label="Anhalteweg als Strecke">
          {([['Reaktionsweg', 0, b.sr, 'var(--s1)'], ['Bremsweg', b.sr, b.total, 'var(--s2)']] as const).map(([n, p, q, c]) => <g key={n}><rect x={52 + (p / span) * 572} width={((q - p) / span) * 572} y={44} height={30} fill={c} /><text x={52 + (p / span) * 572} y={n === 'Bremsweg' ? 34 : 97} className="strong">{n} {de(q - p, 1)} m</text></g>)}
        </Svg>
        <Plot label="Geschwindigkeit über dem Weg" x={[0, span]} y={[0, vmax]} xl="Weg s in m" yl="v in m/s" h={280} ny={5}>{(s) => <><Curve s={s} n={600} f={(x) => (x <= b.sr ? b.v : x <= b.total ? Math.sqrt(Math.max(0, b.v ** 2 - 2 * a * (x - b.sr))) : NaN)} color="var(--c)" /><line x1={s.X(b.sr)} x2={s.X(b.sr)} y1={0} y2={999} stroke="var(--text-3)" strokeDasharray="5 5" /></>}</Plot>
      </div>
      <div className="controls">
        <Slider label="Geschwindigkeit" value={v} min={10} max={160} step={5} unit="km/h" onChange={setV} />
        <Slider label="Reaktionszeit" value={tr} min={0.5} max={3} step={0.1} unit="s" digits={1} onChange={setTr} />
        <Seg label="Fahrbahn" value={r} onChange={setR} options={Object.entries(ROADS).map(([k, x]) => [k, x[0]])} />
        <Readout items={[['Anhalteweg', de(b.total, 1) + ' m'], ['Bremszeit', de(b.tb, 1) + ' s'], ['Verzögerung', de(a, 1) + ' m/s²'], ['Faustregel gesamt', de(b.rule.sr + b.rule.sb, 0) + ' m']]} />
        <p className="small">Die Verzögerungen sind typische Richtwerte. Die Faustregel der Fahrschule rechnet bewusst vorsichtig: (v/10) · 3 + (v/10)².</p>
      </div>
    </div>
  )
}
export function Oscillator() {
  const [kind, setKind] = useState<'faden' | 'feder'>('faden')
  const [l, setL] = useState(1), [m, setM] = useState(0.5), [D, setD] = useState(20), [A, setA] = useState(8), [dl, setDl] = useState(0)
  const c = useClock()
  const T = kind === 'faden' ? pendulumT(l) : springT(m, D), y = (t: number) => damped(A, T, dl, t), now = y(c.t)
  const window0 = Math.max(0, c.t - 6), px = 110
  const ang = Math.asin(Math.max(-0.6, Math.min(0.6, now / 100 / l))), L = 60 + l * 75
  const by = 170 - now * 5
  return (
    <div className="body" ref={c.box}>
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(110px, 1fr) 2.4fr' }}>
        <Svg viewBox="0 0 220 330" role="img" aria-label="Schwinger">
          <line x1={50} x2={170} y1={20} y2={20} stroke="var(--text-3)" strokeWidth={6} strokeLinecap="round" />
          {kind === 'faden' ? <><line x1={px} y1={20} x2={px} y2={26 + L} stroke="var(--line)" strokeDasharray="4 5" strokeWidth={2} /><line x1={px} y1={20} x2={px + L * Math.sin(ang)} y2={20 + L * Math.cos(ang)} stroke="var(--text-2)" strokeWidth={2} /><circle cx={px + L * Math.sin(ang)} cy={20 + L * Math.cos(ang)} r={16} fill="var(--c)" /></>
            : <><polyline fill="none" stroke="var(--text-2)" strokeWidth={2.5} points={Array.from({ length: 21 }, (_, i) => `${px + (i === 0 || i === 20 ? 0 : i % 2 ? 16 : -16)},${20 + ((by - 44) * i) / 20}`).join(' ')} /><rect x={px - 14 - m * 18} width={28 + m * 36} y={by - 24} height={48} rx={7} fill="var(--c)" /><line x1={30} x2={190} y1={170} y2={170} stroke="var(--text-3)" strokeDasharray="4 5" /></>}
        </Svg>
        <Plot label="y(t)-Diagramm" x={[window0, window0 + 8]} y={[-16, 16]} xl="t in s" yl="y in cm" h={330} w={480} ny={6}>{(s) => <><Curve s={s} f={(t) => (t <= c.t ? y(t) : NaN)} /><Curve s={s} f={y} width={1.4} dash="3 6" />{dl > 0 && <><Curve s={s} f={(t) => A * Math.exp(-dl * t)} color="var(--s2)" width={1.6} dash="7 5" /><Curve s={s} f={(t) => -A * Math.exp(-dl * t)} color="var(--s2)" width={1.6} dash="7 5" /></>}<circle cx={s.X(c.t)} cy={s.Y(now)} r={6} fill="var(--c)" /></>}</Plot>
      </div>
      <div className="controls">
        <Seg label="Schwinger" value={kind} onChange={(k) => { setKind(k); c.setT(0) }} options={[['faden', 'Fadenpendel'], ['feder', 'Federschwinger']]} />
        {kind === 'faden' ? <Slider label="Pendellänge l" value={l} min={0.25} max={3} step={0.05} unit="m" onChange={setL} /> : <><Slider label="Masse m" value={m} min={0.1} max={2} step={0.1} unit="kg" onChange={setM} /><Slider label="Federkonstante D" value={D} min={5} max={60} step={1} unit="N/m" onChange={setD} /></>}
        <Slider label="Amplitude zu Beginn" value={A} min={2} max={14} step={1} unit="cm" onChange={setA} />
        <Slider label="Dämpfung" value={dl} min={0} max={0.6} step={0.05} unit="1/s" onChange={setDl} />
        <Readout items={[['Periodendauer T', de(T) + ' s'], ['Frequenz f', de(1 / T) + ' Hz']]} />
        <Play c={c} />
      </div>
    </div>
  )
}
export function Resonance() {
  const [f, setF] = useState(0.5), [d, setD] = useState(0.4)
  const c = useClock(), f0 = 1, amp = resonance(f, f0, d)
  const phase = Math.atan2(2 * d * 2 * Math.PI * f, (2 * Math.PI) ** 2 * (f0 ** 2 - f ** 2))
  const ex = Math.sin(2 * Math.PI * f * c.t) * 8, y = Math.sin(2 * Math.PI * f * c.t - phase) * Math.min(amp, 9) * 8, by = 190 + y, ty = 34 + ex
  return (
    <div className="body" ref={c.box}>
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(80px, 1fr) 3.4fr' }}>
        <Svg viewBox="0 0 140 340" role="img" aria-label="Angeregter Federschwinger"><line x1={30} x2={110} y1={ty} y2={ty} stroke="var(--s2)" strokeWidth={8} strokeLinecap="round" /><polyline fill="none" stroke="var(--text-2)" strokeWidth={2.5} points={Array.from({ length: 19 }, (_, i) => `${70 + (i === 0 || i === 18 ? 0 : i % 2 ? 14 : -14)},${ty + ((by - 20 - ty) * i) / 18}`).join(' ')} /><rect x={46} y={by - 20} width={48} height={40} rx={7} fill="var(--c)" /></Svg>
        <Plot label="Resonanzkurve" x={[0, 2]} y={[0, 10]} xl="Anregungsfrequenz f in Hz" yl="Amplitude / Anregung" h={340} w={500} ny={5} onMove={(x) => setF(Math.max(0.05, Math.min(2, Math.round(x * 100) / 100)))}>{(s) => <><Curve s={s} f={(x) => resonance(x, f0, d)} /><line x1={s.X(1)} x2={s.X(1)} y1={0} y2={999} stroke="var(--text-3)" strokeDasharray="5 5" /><circle cx={s.X(f)} cy={s.Y(Math.min(amp, 10))} r={9} fill="var(--c)" stroke="var(--surface)" strokeWidth={3} /></>}</Plot>
      </div>
      <div className="controls">
        <Slider label="Anregungsfrequenz f" value={f} min={0.05} max={2} step={0.01} unit="Hz" onChange={setF} />
        <Slider label="Dämpfung" value={d} min={0.35} max={2.5} step={0.05} unit="1/s" onChange={setD} />
        <Readout items={[['Verstärkung', de(amp, 1) + '-fach'], ['Eigenfrequenz f₀', '1 Hz']]} />
        <p role="status" className="small">{f < 0.6 ? 'Weit unter der Eigenfrequenz folgt der Körper der Anregung fast unverändert.' : f > 1.5 ? 'Weit über der Eigenfrequenz kommt der träge Körper kaum mit. Er schwingt gegenläufig und schwach.' : 'Nahe der Eigenfrequenz wird im richtigen Takt Energie zugeführt: Resonanz.'}</p>
        <Play c={c} />
      </div>
    </div>
  )
}
export function Superposition() {
  const [l1, setL1] = useState(4), [l2, setL2] = useState(4), [A2, setA2] = useState(1), [ph, setPh] = useState(60), [dir, setDir] = useState<'gleich' | 'gegen'>('gleich')
  const c = useClock(), v = 2
  const y1 = (s: number) => wave(1, l1, v / l1, s, c.t), y2 = (s: number) => (dir === 'gleich' ? wave(A2, l2, v / l2, s, c.t, (-ph * Math.PI) / 180) : wave(A2, l2, v / l2, -s, c.t, (-ph * Math.PI) / 180))
  const stat = dir === 'gegen' && l1 === l2 && A2 === 1
  return (
    <div className="body" ref={c.box}>
      <div><Plot label="Zwei Einzelwellen" x={[0, 12]} y={[-2.2, 2.2]} xl="" yl="Einzelwellen: y in cm" h={190} ny={4}>{(s) => <><Curve s={s} f={y1} color="var(--s1)" /><Curve s={s} f={y2} color="var(--s2)" dash="9 6" /></>}</Plot>
        <Plot label="Summe" x={[0, 12]} y={[-2.2, 2.2]} xl="s in m" yl="Summe: y in cm" h={210} ny={4}>{(s) => <Curve s={s} f={(x) => y1(x) + y2(x)} color="var(--s3)" width={3.6} />}</Plot></div>
      <div className="controls">
        <Seg label="Richtung" value={dir} onChange={setDir} options={[['gleich', 'Gleiche Richtung'], ['gegen', 'Gegeneinander']]} />
        <Slider label="Wellenlänge Welle 1" value={l1} min={1} max={6} step={0.5} unit="m" onChange={setL1} /><Slider label="Wellenlänge Welle 2" value={l2} min={1} max={6} step={0.5} unit="m" onChange={setL2} />
        <Slider label="Amplitude Welle 2" value={A2} min={0} max={1} step={0.1} unit="cm" onChange={setA2} /><Slider label="Phasenverschiebung" value={ph} min={0} max={360} step={15} unit="°" onChange={setPh} />
        <p role="status" className="small">{stat ? 'Stehende Welle: Einige Stellen (Knoten) bleiben immer in Ruhe.' : dir === 'gleich' && l1 === l2 ? (ph === 180 ? (A2 === 1 ? 'Vollständige Auslöschung: Berg trifft auf Tal.' : 'Abschwächung: Berg trifft auf Tal.') : ph % 360 === 0 ? 'Verstärkung: Berg trifft auf Berg.' : 'Teilweise Verstärkung oder Abschwächung.') : 'Beide Wellen laufen mit v = 2 m/s. Aus v = λ · f folgt: Die kürzere Welle hat die höhere Frequenz.'}</p>
        <Play c={c} />
      </div>
    </div>
  )
}
