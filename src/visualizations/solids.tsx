import { useState } from 'react'
import { SOLIDS, type Solid } from '../simulations/math'
import { de, Readout, Slider, Toggle } from '../design-system/ui'
import { mat, Stage3D, THREE, type Label } from './Stage3D'

const square = (g: THREE.BufferGeometry) => { g.rotateY(Math.PI / 4); return g }
function build(k: Solid, r: number, h: number, cut: boolean) {
  const g = new THREE.Group(), hh = h / 2
  const geo = k === 'zylinder' ? new THREE.CylinderGeometry(r, r, h, 64) : k === 'kegel' ? new THREE.ConeGeometry(r, h, 64) : k === 'pyramide' ? square(new THREE.ConeGeometry(r / Math.SQRT2, h, 4)) : k === 'kugel' ? new THREE.SphereGeometry(r, 48, 32) : new THREE.BoxGeometry(r, h, r)
  g.add(new THREE.Mesh(geo, mat('#8d6bdc', { transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false })), new THREE.LineSegments(new THREE.EdgesGeometry(geo, 25), new THREE.LineBasicMaterial({ color: '#4a2f96' })))
  const line = (a: THREE.Vector3, b: THREE.Vector3, c: string) => g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([a, b]), new THREE.LineBasicMaterial({ color: c })))
  const v = (x: number, y: number, z = 0) => new THREE.Vector3(x, y, z), labels: Label[] = []
  const flat = k === 'pyramide' || k === 'prisma', half = flat ? r / 2 : r
  if (k === 'kugel') { line(v(0, 0), v(r, 0), '#c8500a'); labels.push({ text: 'r', at: v(r / 2, 0.2) }) } else {
    if (cut) line(v(0, -hh), v(0, hh), '#c8500a'), labels.push({ text: 'h', at: v(0.18, 0) })
    if (flat) labels.push({ text: 'a', at: v(0, -hh - 0.22, half) }); else { line(v(0, -hh), v(r, -hh), '#c8500a'); labels.push({ text: 'r', at: v(r / 2, -hh - 0.2) }) }
    if (cut && (k === 'kegel' || k === 'pyramide')) { line(v(0, -hh), v(half, -hh), '#c8500a'); line(v(half, -hh), v(0, hh), '#14804a'); labels.push({ text: k === 'kegel' ? 's' : 'hₛ', at: v(half / 2 + 0.22, 0.1) }) }
  }
  return { object: g, labels }
}
export function Solids({ params }: { params: Record<string, string> }) {
  const [k, setK] = useState<Solid>((params.start as Solid) in SOLIDS ? (params.start as Solid) : 'kegel'), [r, setR] = useState(2), [h, setH] = useState(3), [cut, setCut] = useState(true)
  const s = SOLIDS[k], flat = k === 'pyramide' || k === 'prisma', V = s.V(r, h), O = s.O(r, h)
  return (
    <div className="body">
      <Stage3D aria={`Körper: ${s.name}`} build={() => build(k, r, h, cut)} deps={[k, r, h, cut]} distance={11} height={380} />
      <div className="controls">
        <label className="small">Körper<select className="field" value={k} onChange={(e) => setK(e.target.value as Solid)}>{Object.entries(SOLIDS).map(([i, x]) => <option key={i} value={i}>{x.name}</option>)}</select></label>
        <Slider label={flat ? 'Grundkante a' : 'Radius r'} value={r} min={0.5} max={3} step={0.1} unit="cm" onChange={setR} />{k !== 'kugel' && <Slider label="Höhe h" value={h} min={0.5} max={5} step={0.1} unit="cm" onChange={setH} />}
        <Readout items={[['Volumen', de(V) + ' cm³'], ['Oberfläche', de(O) + ' cm²'], ...(k === 'kegel' ? [['Mantellinie s', de(Math.hypot(r, h)) + ' cm'] as [string, string]] : k === 'pyramide' ? [['Seitenhöhe hₛ', de(Math.hypot(h, r / 2)) + ' cm'] as [string, string]] : [])]} />
        <Toggle label="Hilfslinien" value={cut} onChange={setCut} />
        <p className="small">Verdopple den Radius und vergleiche: Die Oberfläche wächst {k === 'kugel' ? 'auf das Vierfache, das Volumen auf das Achtfache' : 'anders als das Volumen'}.</p>
      </div>
    </div>
  )
}
