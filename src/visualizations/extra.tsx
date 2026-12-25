import { useState } from 'react'
import { conflict, pedigree, type Mode, type Person } from '../simulations/biology'
import { kepler, lens, orbitSpeed } from '../simulations/physics'
import { Icon } from '../design-system/Icon'
import { de, Readout, Seg, Slider, Toggle } from '../design-system/ui'
import { Svg, useClock } from './Plot'

export function Lens() {
  const [g, setG] = useState(30), [f, setF] = useState(12), G = 4
  const im = lens(g, f, G), S = 4.6, V = 11, X = (x: number) => 320 + x * S, Y = (y: number) => 160 - y * V
  const real = im && im.b > 0
  const ray = (y0: number, slope: number) => {
    // Strahl hinter der Linse ab Höhe y0, dazu bei virtuellem Bild die Verlängerung nach vorn.
    return <><line x1={X(0)} y1={Y(y0)} x2={X(70)} y2={Y(y0 + slope * 70)} stroke="var(--s2)" strokeWidth={2.4} />{im && !real && <line x1={X(0)} y1={Y(y0)} x2={X(im.b)} y2={Y(im.B * -1)} stroke="var(--s2)" strokeWidth={1.8} strokeDasharray="6 6" />}</>
  }
  const Bdraw = im ? (real ? -im.B : -im.B) : 0
  return (
    <div className="body">
      <Svg viewBox="0 0 640 320" role="img" aria-label="Strahlengang an einer Sammellinse">
        <line x1={8} x2={632} y1={160} y2={160} stroke="var(--text-3)" strokeWidth={1.4} /><text x={630} y={178} textAnchor="end">optische Achse</text>
        <path d="M320 26C337 90 337 230 320 294C303 230 303 90 320 26Z" fill="color-mix(in srgb, var(--s1) 22%, transparent)" stroke="var(--s1)" strokeWidth={2} />
        {[-1, 1].map((s) => <g key={s}><circle cx={X(s * f)} cy={160} r={4.5} fill="var(--text)" /><text x={X(s * f)} y={184} textAnchor="middle" className="strong">{s < 0 ? 'F' : 'F′'}</text></g>)}
        <g><line x1={X(-g)} y1={Y(G)} x2={X(0)} y2={Y(G)} stroke="var(--s2)" strokeWidth={2.4} />{ray(G, -G / f)}</g>
        <g><line x1={X(-g)} y1={Y(G)} x2={X(0)} y2={Y(0)} stroke="var(--s2)" strokeWidth={2.4} />{ray(0, -G / g)}</g>
        <line x1={X(-g)} x2={X(-g)} y1={160} y2={Y(G) + 9} stroke="var(--s3)" strokeWidth={5} /><path d={`M${X(-g)} ${Y(G) - 3}l-9 14h18z`} fill="var(--s3)" /><text x={X(-g)} y={Y(G) - 12} textAnchor="middle" className="strong">G</text>
        {im && Math.abs(im.b) <= 69 && <g opacity={real ? 1 : 0.6}><line x1={X(im.b)} x2={X(im.b)} y1={160} y2={Y(Bdraw)} stroke="var(--s4)" strokeWidth={5} strokeDasharray={real ? undefined : '7 5'} /><path d={`M${X(im.b)} ${Y(Bdraw) + (real ? 3 : -3)}l-9 ${real ? -14 : 14}h18z`} fill="var(--s4)" /><text x={X(im.b) + 14} y={Y(Bdraw) + (real ? 4 : 0)} className="strong">B</text></g>}
      </Svg>
      <div className="controls">
        <Slider label="Gegenstandsweite g" value={g} min={4} max={60} step={0.5} unit="cm" onChange={setG} />
        <Slider label="Brennweite f" value={f} min={6} max={20} step={0.5} unit="cm" onChange={setF} />
        <Readout items={[['Bildweite b', im ? de(im.b, 1) + ' cm' : 'kein Bild'], ['Bildgröße B (G = 4 cm)', im ? de(Math.abs(im.B), 1) + ' cm' : '–'], ['1/g + 1/b', im ? de(1 / g + 1 / im.b, 4) + ' 1/cm' : '–'], ['1/f', de(1 / f, 4) + ' 1/cm']]} />
        <p role="status" className="small">{!im ? 'Gegenstand im Brennpunkt: Die Strahlen verlassen die Linse parallel. Es entsteht kein Bild.' : !real ? 'Gegenstand innerhalb der Brennweite: Das Bild ist virtuell, aufrecht und vergrößert. So wirkt eine Lupe.' : g > 2 * f ? 'Reelles, umgekehrtes, verkleinertes Bild, wie in Kamera und Auge.' : Math.abs(g - 2 * f) < 1e-6 ? 'Doppelte Brennweite: Bild und Gegenstand sind gleich groß.' : 'Reelles, umgekehrtes, vergrößertes Bild, wie beim Projektor.'}{im && Math.abs(im.b) > 69 ? ' Das Bild liegt außerhalb der Zeichnung.' : ''}</p>
      </div>
    </div>
  )
}

export function Kepler() {
  const [e, setE] = useState(0.5), [a, setA] = useState(1), [sec, setSec] = useState(true)
  const c = useClock(), T = a ** 1.5, dm = 0.55, S = 215
  const at = (M: number) => { const p = kepler(((M % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI), e); return [320 + (p.x + e) * S, 200 - p.y * S, Math.hypot(p.x, p.y) * a] as const }
  const M = (c.t / (6 * T)) * 2 * Math.PI, [px, py, r] = at(M), sx = 320 + e * S
  const wedge = (m0: number) => `M${sx} 200` + Array.from({ length: 25 }, (_, i) => { const q = at(m0 - dm / 2 + (dm * i) / 24); return `L${q[0].toFixed(1)} ${q[1].toFixed(1)}` }).join('') + 'Z'
  return (
    <div className="body" ref={c.box}>
      <Svg viewBox="60 -30 520 460" role="img" aria-label="Planet auf einer Ellipsenbahn">
        <ellipse cx={320} cy={200} rx={S} ry={S * Math.sqrt(1 - e * e)} fill="none" stroke="var(--text-3)" strokeWidth={2} />
        {sec && <><path d={wedge(0)} fill="var(--s2)" opacity={0.45} /><path d={wedge(Math.PI)} fill="var(--s1)" opacity={0.45} /></>}
        <line x1={sx} y1={200} x2={px} y2={py} stroke="var(--text-2)" strokeDasharray="5 5" strokeWidth={1.6} />
        <circle cx={sx} cy={200} r={15} fill="#ffc94d" stroke="#c98f10" strokeWidth={1.5} /><text x={sx} y={234} textAnchor="middle" className="strong">Sonne</text>
        <circle cx={320 - e * S} cy={200} r={3.5} fill="var(--text-3)" /><circle cx={px} cy={py} r={10} fill="var(--c)" stroke="var(--surface)" strokeWidth={2} />
        <text x={320 + S - 6} y={176} textAnchor="end">Perihel</text><text x={320 - S + 8} y={176}>Aphel</text>
      </Svg>
      <div className="controls">
        <Slider label="Exzentrizität (Form der Ellipse)" value={e} min={0} max={0.7} step={0.01} onChange={setE} />
        <Slider label="Große Halbachse a" value={a} min={0.4} max={2} step={0.05} unit="AE" onChange={setA} />
        <Readout items={[['Abstand zur Sonne', de(r) + ' AE'], ['Geschwindigkeit', de(orbitSpeed(r, a), 1) + ' km/s'], ['im Perihel', de(orbitSpeed(a * (1 - e), a), 1) + ' km/s'], ['im Aphel', de(orbitSpeed(a * (1 + e), a), 1) + ' km/s'], ['Umlaufzeit T', de(T) + (T === 1 ? ' Jahr' : ' Jahre')], ['T² und a³', `${de(T * T)} und ${de(a ** 3)}`]]} />
        <Toggle label="Flächen gleicher Zeit zeigen" value={sec} onChange={setSec} />
        <p className="small">Beide farbigen Flächen überstreicht die Verbindungslinie in gleicher Zeit. Sie sind gleich groß, obwohl die Bahnstücke verschieden lang sind. Echte Planetenbahnen sind viel runder: Bei der Erde ist die Exzentrizität 0,017. Die Zeichnung passt ihren Maßstab an a an.</p>
        <div className="row"><button className="btn" onClick={() => c.setOn(!c.on)}><Icon n={c.on ? 'pause' : 'play'} size={18} />{c.on ? 'Anhalten' : 'Abspielen'}</button></div>
      </div>
    </div>
  )
}

const P = (id: string, sex: 'm' | 'w', ill: number, x: number, father?: string, mother?: string): Person & { x: number } => ({ id, sex, ill: !!ill, x, father, mother })
const FAMILIES: Record<string, { name: string; people: (Person & { x: number })[] }> = {
  a: { name: 'Familie A', people: [P('I-1', 'm', 0, 150), P('I-2', 'w', 0, 250), P('II-1', 'm', 0, 80, 'I-1', 'I-2'), P('II-2', 'w', 1, 180, 'I-1', 'I-2'), P('II-3', 'm', 0, 280, 'I-1', 'I-2'), P('II-4', 'w', 0, 400), P('III-1', 'w', 0, 300, 'II-3', 'II-4'), P('III-2', 'm', 0, 390, 'II-3', 'II-4')] },
  b: { name: 'Familie B', people: [P('I-1', 'm', 1, 180), P('I-2', 'w', 1, 290), P('II-1', 'w', 1, 130, 'I-1', 'I-2'), P('II-2', 'm', 0, 230, 'I-1', 'I-2'), P('II-3', 'w', 0, 340, 'I-1', 'I-2'), P('II-4', 'm', 1, 460), P('III-1', 'm', 1, 350, 'II-4', 'II-3'), P('III-2', 'w', 0, 450, 'II-4', 'II-3')] },
  c: { name: 'Familie C', people: [P('I-1', 'm', 1, 170), P('I-2', 'w', 0, 280), P('II-1', 'm', 0, 110, 'I-1', 'I-2'), P('II-2', 'w', 0, 220, 'I-1', 'I-2'), P('II-3', 'm', 0, 340), P('II-4', 'w', 0, 455, 'I-1', 'I-2'), P('III-1', 'm', 1, 210, 'II-3', 'II-2'), P('III-2', 'w', 0, 290, 'II-3', 'II-2'), P('III-3', 'm', 1, 370, 'II-3', 'II-2')] },
}
const MODES: [Mode, string][] = [['AR', 'autosomal-rezessiv'], ['AD', 'autosomal-dominant'], ['XR', 'X-chromosomal-rezessiv']]
export function Pedigree() {
  const [fam, setFam] = useState('a'), [mode, setMode] = useState<Mode>('AR'), [sel, setSel] = useState('II-2'), [show, setShow] = useState(false)
  const ps = FAMILIES[fam].people, res = pedigree(ps, mode), bad = res ? undefined : conflict(ps, mode), pos = new Map(ps.map((p) => [p.id, p]))
  const row = (p: Person) => ({ I: 60, II: 180, III: 300 })[p.id.split('-')[0]]!
  const couples = [...new Set(ps.filter((p) => p.father).map((p) => p.father + '|' + p.mother))].map((k) => { const [f, m] = k.split('|').map((i) => pos.get(i)!); return { f, m, kids: ps.filter((p) => p.father === f.id && p.mother === m.id) } })
  const s = pos.get(sel) ?? ps[0], label = (g: string) => (mode === 'XR' ? g.replace(/A/g, 'Xᴬ').replace(/a/g, 'Xᵃ') : g)
  const father = s.father && pos.get(s.father), mother = s.mother && pos.get(s.mother)
  return (
    <div className="body">
      <Svg viewBox="20 10 520 350" role="group" aria-label={`Stammbaum ${FAMILIES[fam].name}`}>
        <g stroke="var(--text-3)" strokeWidth={2} fill="none">{couples.map(({ f, m, kids }) => { const y = row(f), mx = (f.x + m.x) / 2, bus = y + 62, xs = [mx, ...kids.map((k) => k.x)]; return <g key={f.id + m.id}><line x1={f.x} x2={m.x} y1={y} y2={y} /><line x1={mx} x2={mx} y1={y} y2={bus} /><line x1={Math.min(...xs)} x2={Math.max(...xs)} y1={bus} y2={bus} />{kids.map((k) => <line key={k.id} x1={k.x} x2={k.x} y1={bus} y2={row(k)} />)}</g> })}</g>
        {ps.map((p) => { const y = row(p), on = p.id === s.id, fill = p.ill ? 'var(--c)' : 'var(--surface)', st = { fill, stroke: bad?.id === p.id ? 'var(--bad)' : on ? 'var(--s2)' : 'var(--text-2)', strokeWidth: on || bad?.id === p.id ? 5 : 2.4 }; return (
          <g key={p.id} role="button" tabIndex={0} aria-pressed={on} aria-label={`${p.id}, ${p.sex === 'm' ? 'männlich' : 'weiblich'}, ${p.ill ? 'Merkmalsträger' : 'nicht betroffen'}`} style={{ cursor: 'pointer' }} onClick={() => setSel(p.id)} onKeyDown={(k) => { if (k.key === 'Enter' || k.key === ' ') { k.preventDefault(); setSel(p.id) } }}>
            <rect x={p.x - 30} y={y - 30} width={60} height={62} fill="transparent" />{p.sex === 'm' ? <rect x={p.x - 19} y={y - 19} width={38} height={38} {...st} /> : <circle cx={p.x} cy={y} r={20} {...st} />}
            <text x={p.x} y={y + 41} textAnchor="middle" className="strong">{show && res ? res[p.id].map(label).join(' | ') : p.id}</text></g>) })}
      </Svg>
      <div className="controls">
        <Seg label="Familie" value={fam} onChange={(f) => { setFam(f); setSel('II-2') }} options={Object.entries(FAMILIES).map(([k, v]) => [k, v.name])} />
        <label className="small">Vermuteter Erbgang<select className="field" value={mode} onChange={(e) => setMode(e.target.value as Mode)}>{MODES.map(([k, n]) => <option key={k} value={k}>{n}</option>)}</select></label>
        <p role="status" className={'notice ' + (res ? 'good' : 'bad')}>{res ? 'Dieser Erbgang ist mit allen Personen vereinbar.' : bad ? `Widerspruch bei ${bad.id}: Mit diesem Erbgang könnten ${bad.father} und ${bad.mother} kein solches Kind haben.` : 'Dieser Erbgang führt in der Familie insgesamt zu einem Widerspruch.'}</p>
        {res && <p><b>{s.id}</b> {father && mother ? `(Kind von ${father.id} und ${mother.id}) ` : ''}hat {res[s.id].length > 1 ? 'einen der Genotypen' : 'sicher den Genotyp'} <b>{res[s.id].map(label).join(' oder ')}</b>.</p>}
        <Toggle label="Genotypen eintragen" value={show} onChange={setShow} />
        <p className="small">Quadrat: männlich. Kreis: weiblich. Gefüllt: Merkmal ausgeprägt. {mode === 'AD' ? 'Hier ist A das Krankheitsallel.' : 'Hier ist a das Krankheitsallel.'} Passen mehrere Erbgänge, reicht der Stammbaum allein nicht für eine Entscheidung.</p>
      </div>
    </div>
  )
}

type Pol = 'thermo' | 'duro' | 'elast'
export function Polymers() {
  const [k, setK] = useState<Pol>('thermo'), [T, setT] = useState(1), [pull, setPull] = useState(0), c = useClock()
  // Qualitatives Modell: 0 kalt, 1 Raumtemperatur, 2 heiß, 3 sehr heiß.
  const melt = k === 'thermo' ? Math.max(0, Math.min(1, (T - 1.4) / 0.8)) : 0, broken = T > 2.7 && k !== 'thermo'
  const stretch = pull * (k === 'elast' ? 1 : k === 'duro' ? 0.03 : 0.12 + 0.5 * melt), amp = 15 * (1 - (k === 'elast' ? 0.85 : 0.25) * stretch), W = 380 * (1 + 0.42 * stretch), jit = 0.6 + 2.6 * (T / 3)
  const N = 6, pt = (r: number, u: number): [number, number] => {
    const slide = k === 'thermo' ? (r % 2 ? 1 : -1) * (12 + 46 * pull * (0.15 + melt)) : 0
    const wob = Math.sin(c.t * (5 + r) + u * 37 + r * 3) * jit, w2 = Math.cos(c.t * (6 + r) + u * 29 + r) * jit
    return [320 + (u - 0.5) * W + slide + wob + broken_(r, u, 7), 64 + r * 38 * (1 - 0.16 * stretch) + Math.sin(u * (k === 'duro' ? 26 : 19) + r * 1.7) * amp + w2 + broken_(u, r, 5)]
  }
  function broken_(a: number, b: number, s: number) { return broken ? Math.sin(a * 51 + b * 87) * s : 0 }
  const line = (r: number) => Array.from({ length: 61 }, (_, i) => { const [x, y] = pt(r, i / 60), gap = broken && (i * 7 + r * 11) % 17 === 0; return `${i === 0 || gap ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}` }).join('')
  const links = k === 'thermo' ? [] : Array.from({ length: N - 1 }, (_, r) => (k === 'duro' ? [0.06, 0.18, 0.3, 0.42, 0.54, 0.66, 0.78, 0.9] : r % 2 ? [0.3, 0.75] : [0.15, 0.55]).map((u) => [r, u + (r % 2) * 0.04] as const)).flat()
  const text = { thermo: melt > 0.5 ? 'Die Wärmebewegung überwindet die Anziehung zwischen den Ketten. Sie gleiten aneinander vorbei: Der Stoff ist weich und lässt sich neu formen. Beim Abkühlen wird er wieder fest.' : 'Die Ketten sind nicht verbunden. Nur zwischenmolekulare Kräfte halten sie zusammen. Der Stoff ist fest, lässt sich aber ein wenig dehnen.', duro: broken ? 'Bei sehr hoher Temperatur brechen Elektronenpaarbindungen in Ketten und Netz. Der Stoff zersetzt sich, statt zu schmelzen.' : 'Ein engmaschiges Netz aus Elektronenpaarbindungen hält jede Kette fest. Der Stoff bleibt auch beim Erwärmen hart und wird nicht weich.', elast: broken ? 'Bei sehr hoher Temperatur brechen Elektronenpaarbindungen. Der Stoff zersetzt sich, statt zu schmelzen.' : pull > 0.3 ? 'Die geknäuelten Ketten werden gestreckt. Die wenigen Netzpunkte verhindern, dass sie abgleiten. Lässt der Zug nach, knäueln sie sich wieder.' : 'Die Ketten sind geknäuelt und nur an wenigen Stellen vernetzt. Deshalb lässt sich der Stoff stark dehnen.' }[k]
  return (
    <div className="body" ref={c.box}>
      <Svg viewBox="0 0 640 310" role="img" aria-label="Kettenmodell eines Kunststoffs">
        {links.map(([r, u], i) => { const a = pt(r, u), b = pt(r + 1, u); return broken && i % 3 === 0 ? null : <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="var(--s2)" strokeWidth={4} strokeLinecap="round" /> })}
        {Array.from({ length: N }, (_, r) => <path key={r} d={line(r)} fill="none" stroke="var(--c)" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />)}
        {pull > 0 && [-1, 1].map((s) => <path key={s} d={`M${320 + s * (270 - 0)} 155h${s * (14 + 24 * pull)}m${-s * 9} -8l${s * 9} 8l${-s * 9} 8`} fill="none" stroke="var(--text)" strokeWidth={3.5} strokeLinecap="round" />)}
      </Svg>
      <div className="controls">
        <Seg label="Kunststoffart" value={k} onChange={setK} options={[['thermo', 'Thermoplast'], ['duro', 'Duroplast'], ['elast', 'Elastomer']]} />
        <label className="slider"><span>Temperatur<output>{T < 0.7 ? 'kalt' : T < 1.5 ? 'Raumtemperatur' : T <= 2.7 ? 'heiß' : 'sehr heiß'}</output></span><input type="range" min={0} max={3} step={0.1} value={T} onChange={(e) => setT(+e.target.value)} /></label>
        <Slider label="Zug" value={Math.round(pull * 100)} min={0} max={100} step={5} unit="%" onChange={(v) => setPull(v / 100)} />
        <p role="status" style={{ minHeight: 104 }}>{text}</p>
        <p className="small">Kettenmodell, nicht maßstäblich. Dicke Linien: Polymerketten. Kurze Querverbindungen: Elektronenpaarbindungen zwischen den Ketten.</p>
      </div>
    </div>
  )
}
