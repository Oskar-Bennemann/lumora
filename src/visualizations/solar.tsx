import { useRef, useState } from 'react'
import { kepler } from '../simulations/physics'
import { Readout, Seg, Slider, Toggle } from '../design-system/ui'
import { ball, Stage3D, THREE, type Label } from './Stage3D'

/** Bahndaten: NASA Planetary Fact Sheets. a in AE, Umlaufzeit in Jahren, Durchmesser in km. */
const PL: [name: string, a: number, e: number, incl: number, T: number, d: number, moons: string, color: string, text: string][] = [
  ['Merkur', 0.387, 0.206, 7, 0.241, 4879, '0', '#a59c92', 'Kleinster Planet, fast ohne Atmosphäre. Tags über 400 °C, nachts unter −170 °C.'],
  ['Venus', 0.723, 0.007, 3.4, 0.615, 12104, '0', '#e0b876', 'Dichte CO₂-Atmosphäre, durch den Treibhauseffekt rund 460 °C heiß.'],
  ['Erde', 1, 0.017, 0, 1, 12756, '1', '#4b86d8', 'Einziger bekannter Planet mit flüssigen Ozeanen an der Oberfläche und Leben.'],
  ['Mars', 1.524, 0.094, 1.8, 1.881, 6792, '2', '#cf5f3a', 'Gesteinsplanet mit dünner CO₂-Atmosphäre und Polkappen.'],
  ['Jupiter', 5.204, 0.049, 1.3, 11.86, 142984, 'über 90', '#d8a878', 'Größter Planet, ein Gasriese mit mehr als der doppelten Masse aller übrigen Planeten zusammen.'],
  ['Saturn', 9.58, 0.052, 2.5, 29.4, 120536, 'über 140', '#e2cc92', 'Gasriese mit auffälligem Ringsystem aus Eis und Gestein.'],
  ['Uranus', 19.2, 0.047, 0.8, 83.7, 51118, 'über 25', '#8fd3dc', 'Eisriese, dessen Drehachse fast in der Bahnebene liegt.'],
  ['Neptun', 30.05, 0.01, 1.8, 163.7, 49528, '16', '#4767d6', 'Äußerster Planet, ein Eisriese mit sehr schnellen Winden.'],
]
export function SolarSystem() {
  const [range, setRange] = useState<'innen' | 'alle'>('innen')
  const [speed, setSpeed] = useState(0.2)
  const [sel, setSel] = useState<string | null>('Erde')
  const [labels, setLabels] = useState(true)
  const v = useRef(speed), time = useRef(0)
  v.current = speed
  const list = range === 'innen' ? PL.slice(0, 4) : PL.slice(2), scale = range === 'innen' ? 3 : 0.155
  const build = () => {
    const g = new THREE.Group(), labs: Label[] = [{ text: 'Sonne', at: new THREE.Vector3(0, 0.45, 0) }]
    g.add(ball(0.24, '#ffd35c', new THREE.Vector3(), undefined, { emissive: new THREE.Color('#ffb52e'), emissiveIntensity: 0.9 }))
    const bodies = list.map((p) => {
      const o = new THREE.Group(); o.rotation.x = THREE.MathUtils.degToRad(p[3])
      const pts = Array.from({ length: 181 }, (_, i) => { const q = kepler((i / 180) * 2 * Math.PI, p[2]); return new THREE.Vector3(q.x * p[1] * scale, 0, -q.y * p[1] * scale) })
      o.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: p[0] === sel ? p[7] : '#8a92a3', transparent: true, opacity: p[0] === sel ? 1 : 0.55 })))
      const r = range === 'innen' ? 0.07 + p[5] / 160000 : 0.06 + p[5] / 900000
      const m = ball(p[0] === sel ? r * 1.35 : r, p[7], new THREE.Vector3(), p[0]); m.add(new THREE.Mesh(new THREE.SphereGeometry(0.28, 8, 6), new THREE.MeshBasicMaterial({ visible: false }))); m.children[0].userData.pick = p[0]
      if (p[0] === 'Saturn') { const ring = new THREE.Mesh(new THREE.RingGeometry(r * 1.6, r * 2.5, 40), new THREE.MeshBasicMaterial({ color: '#cdb98a', side: THREE.DoubleSide })); ring.rotation.x = 1.2; m.add(ring) }
      o.add(m); g.add(o)
      const at = new THREE.Vector3(); labs.push({ text: p[0], at })
      return { p, m, o, at }
    })
    const place = () => bodies.forEach(({ p, m, o, at }) => { const q = kepler(((time.current / p[4]) * 2 * Math.PI) % (2 * Math.PI), p[2]); m.position.set(q.x * p[1] * scale, 0, -q.y * p[1] * scale); at.copy(m.position).applyEuler(o.rotation); at.y += 0.24 })
    place()
    return { object: g, labels: labs, tick: (dt: number) => { time.current += dt * v.current * (range === 'innen' ? 1 : 12); place() } }
  }
  const p = PL.find((x) => x[0] === sel)
  return (
    <div className="body">
      <Stage3D aria="Planetenbahnen um die Sonne" build={build} deps={[range, sel]} distance={13} height={430} labels={labels} onPick={(id) => id && setSel(id)} elevation={0.7} />
      <div className="controls">
        <Seg label="Bereich" value={range} onChange={(r) => { setRange(r); setSel(r === 'innen' ? 'Erde' : 'Jupiter') }} options={[['innen', 'Innere Planeten'], ['alle', 'Erde bis Neptun']]} />
        <Slider label="Zeitraffer" value={speed} min={0} max={1} step={0.05} onChange={setSpeed} unit={range === 'innen' ? 'Jahre je s' : '· 12 Jahre je s'} />
        <div className="row wrap" style={{ gap: 6 }}>{list.map((x) => <button key={x[0]} className="chip" style={{ minHeight: 34 }} aria-pressed={sel === x[0]} onClick={() => setSel(x[0])}><i style={{ width: 11, height: 11, borderRadius: 6, background: x[7] }} />{x[0]}</button>)}</div>
        {p && <><Readout items={[['Abstand zur Sonne', p[1].toLocaleString('de-DE') + ' AE'], ['Umlaufzeit', p[4].toLocaleString('de-DE') + (p[4] === 1 ? ' Jahr' : ' Jahre')], ['Durchmesser', p[5].toLocaleString('de-DE') + ' km'], ['Monde', p[6]]]} /><p className="small">{p[8]}</p></>}
        <Toggle label="Beschriftung" value={labels} onChange={setLabels} />
        <p className="small">Bahnformen, Abstände und Umlaufzeiten sind maßstäblich. Die Planeten sind stark vergrößert, ihre Startpositionen frei gewählt.</p>
      </div>
    </div>
  )
}
