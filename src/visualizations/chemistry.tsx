import { useMemo, useState } from 'react'
import { equivalence, esterCourse, titrationKappa, titrationPH, type Mix } from '../simulations/chemistry'
import { Icon } from '../design-system/Icon'
import { de, Readout, Seg, Slider, Toggle } from '../design-system/ui'
import { Curve, Plot } from './Plot'

const K = 4, T = 10
export function Equilibrium() {
  const [m, setM] = useState<Mix>({ acid: 1, alcohol: 1, ester: 0, water: 0 })
  const [cat, setCat] = useState(true)
  const [view, setView] = useState<'n' | 'v'>('n')
  const course = useMemo(() => esterCourse(m, K, cat ? 0.6 : 0.03, T), [m, cat])
  const end = course.at(-1)!, val = (k: keyof Mix) => (x: number) => course[Math.round((x / T) * 160)]?.mix[k] ?? NaN
  const top = Math.max(1.05, ...course.flatMap((c) => Object.values(c.mix))) * 1.05
  const vTop = Math.max(course[0].hin, course[0].rueck, end.hin) * 1.1 || 1
  const set = (k: keyof Mix) => (v: number) => setM({ ...m, [k]: v })
  const near = Math.abs(end.hin - end.rueck) < 0.02 * Math.max(end.hin, end.rueck, 1e-9)
  return (
    <div className="body">
      <div>
        {view === 'n' ? <Plot label="Stoffmengen über der Zeit" x={[0, T]} y={[0, top]} xl="Zeit in Stunden" yl="n in mol" h={350}>{(s) => <><Curve s={s} f={val('acid')} color="var(--s1)" n={160} /><Curve s={s} f={val('alcohol')} color="var(--s4)" n={160} dash="7 5" /><Curve s={s} f={val('ester')} color="var(--s2)" n={160} /><Curve s={s} f={val('water')} color="var(--s3)" n={160} dash="7 5" /></>}</Plot>
          : <Plot label="Reaktionsgeschwindigkeiten" x={[0, T]} y={[0, vTop]} xl="Zeit in Stunden" yl="Geschwindigkeit" h={350}>{(s) => <><Curve s={s} f={(x) => course[Math.round((x / T) * 160)].hin} color="var(--s1)" n={160} /><Curve s={s} f={(x) => course[Math.round((x / T) * 160)].rueck} color="var(--s2)" n={160} /></>}</Plot>}
        <div className="row wrap small" style={{ padding: '0 18px 8px', gap: 14 }}>{(view === 'n' ? [['Säure', 1], ['Alkohol (gestrichelt)', 4], ['Ester', 2], ['Wasser (gestrichelt)', 3]] : [['Hinreaktion (Esterbildung)', 1], ['Rückreaktion (Hydrolyse)', 2]]).map(([n, i]) => <span key={n} className="row" style={{ gap: 6 }}><i style={{ width: 14, height: 4, borderRadius: 3, background: `var(--s${i})` }} />{n}</span>)}</div>
      </div>
      <div className="controls">
        <Seg label="Diagramm" value={view} onChange={setView} options={[['n', 'Stoffmengen'], ['v', 'Geschwindigkeiten']]} />
        <Slider label="Säure zu Beginn" value={m.acid} min={0} max={3} step={0.25} unit="mol" onChange={set('acid')} />
        <Slider label="Alkohol zu Beginn" value={m.alcohol} min={0} max={3} step={0.25} unit="mol" onChange={set('alcohol')} />
        <Slider label="Ester zu Beginn" value={m.ester} min={0} max={3} step={0.25} unit="mol" onChange={set('ester')} />
        <Slider label="Wasser zu Beginn" value={m.water} min={0} max={3} step={0.25} unit="mol" onChange={set('water')} />
        <Toggle label="Katalysator (Schwefelsäure)" value={cat} onChange={setCat} />
        <Readout items={[['Ester nach 10 h', de(end.mix.ester) + ' mol'], ['Zustand', near ? 'Gleichgewicht' : 'läuft noch']]} />
        <p className="small">Gerechnet mit K = 4, einem gerundeten Wert für Ethansäure und Ethanol. Die Zeitachse ist beispielhaft.</p>
      </div>
    </div>
  )
}
export function Titration() {
  const [acid, setAcid] = useState<'hcl' | 'ac'>('hcl')
  const [kind, setKind] = useState<'ph' | 'kappa'>('ph')
  const [c, setC] = useState(0.08)
  const [vB, setV] = useState(0)
  const [show, setShow] = useState(false)
  const Ka = acid === 'ac' ? 10 ** -4.76 : null, vA = 20, cB = 0.1
  const pH = (v: number) => titrationPH(c, vA, cB, v, Ka), ka = (v: number) => titrationKappa(c, vA, cB, v, Ka)
  const y = kind === 'ph' ? pH : ka, eq = equivalence(c, vA, cB), now = pH(vB)
  // Phenolphthalein: farblos bis pH 8,2, ab etwa 10 kräftig rosa.
  const pink = Math.max(0, Math.min(1, (now - 8.2) / 1.6)), fill = 80 + ((vA + vB) / 60) * 60
  return (
    <div className="body">
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(76px, 118px) minmax(0,1fr)' }}>
        <svg viewBox="0 0 118 350" role="img" aria-label={`Kolben, Indikator ${pink > 0.05 ? 'rosa' : 'farblos'}`} style={{ width: '100%', alignSelf: 'end' }}>
          <rect x={52} y={14} width={14} height={170} fill="none" stroke="var(--text-3)" strokeWidth={2} /><rect x={53} y={14 + vB * 3.8} width={12} height={170 - vB * 3.8} fill="var(--s1)" opacity={0.35} /><path d="M59 184v14M52 190h14" stroke="var(--text-3)" strokeWidth={3} />
          <clipPath id="kolben"><path d="M46 215v36L16 322q-3 12 10 12h66q13 0 10-12L72 251v-36z" /></clipPath>
          <g clipPath="url(#kolben)"><rect x={0} y={340 - fill} width={118} height={fill} fill="var(--s1)" opacity={0.14} /><rect x={0} y={340 - fill} width={118} height={fill} fill="#e0218a" opacity={pink * 0.75} /></g>
          <path d="M46 215v36L16 322q-3 12 10 12h66q13 0 10-12L72 251v-36" fill="none" stroke="var(--text-3)" strokeWidth={2.5} />
        </svg>
        <Plot label="Titrationskurve" x={[0, 40]} y={kind === 'ph' ? [0, 14] : [0, Math.max(ka(0), ka(40)) * 1.1]} xl="V(NaOH) in ml" yl={kind === 'ph' ? 'pH-Wert' : 'Leitfähigkeit in mS/cm'} h={400} w={520} ny={7} nx={5}>{(s) => <><Curve s={s} f={(x) => (x <= vB + 0.01 ? y(x) : NaN)} n={400} />{show && <line x1={s.X(eq)} x2={s.X(eq)} y1={0} y2={999} stroke="var(--s2)" strokeDasharray="6 5" strokeWidth={2} />}<circle cx={s.X(vB)} cy={s.Y(y(vB))} r={7} fill="var(--c)" stroke="var(--surface)" strokeWidth={2} /></>}</Plot>
      </div>
      <div className="controls">
        <Seg label="Säure" value={acid} onChange={(a) => { setAcid(a); setV(0) }} options={[['hcl', 'Salzsäure'], ['ac', 'Essigsäure']]} />
        <Seg label="Messgröße" value={kind} onChange={setKind} options={[['ph', 'pH-Wert'], ['kappa', 'Leitfähigkeit']]} />
        <Slider label="Zugegebene Natronlauge (0,1 mol/l)" value={vB} min={0} max={40} step={0.1} unit="ml" digits={1} onChange={setV} />
        <div className="row wrap"><button className="btn" onClick={() => setV(Math.min(40, +(vB + 1).toFixed(1)))}>+ 1 ml</button><button className="btn" onClick={() => setV(Math.min(40, +(vB + 0.1).toFixed(1)))}>+ 0,1 ml</button><button className="btn" aria-label="Neue Probe" onClick={() => { setC([0.04, 0.06, 0.08, 0.1, 0.12, 0.15][Math.floor(Math.random() * 6)]); setV(0); setShow(false) }}><Icon n="reset" size={18} />Neue Probe</button></div>
        <Readout items={[['pH-Wert', de(now, 1)], ['Leitfähigkeit', de(ka(vB), 1) + ' mS/cm']]} />
        <Toggle label="Äquivalenzpunkt und Lösung" value={show} onChange={setShow} />
        {show ? <p className="small">V(NaOH) = {de(eq, 1)} ml. n(Säure) = n(NaOH) = {de(eq * cB, 2)} mmol. Mit 20 ml Probe folgt c(Säure) = {de(c, 3)} mol/l.</p> : <p className="small">20 ml Säure unbekannter Konzentration liegen vor. Titriere bis zum Umschlag und berechne c.</p>}
      </div>
    </div>
  )
}
