import { useState } from 'react'
import { Slider, Toggle } from '../design-system/ui'
import { ball, rod, Stage3D, THREE, type Label } from './Stage3D'

const SEQ = 'ATGCCGTAAGCTTACGGA'
const PAIR: Record<string, string> = { A: 'T', T: 'A', G: 'C', C: 'G' }
const COL: Record<string, string> = { A: '#e2703a', T: '#e8b93c', G: '#3f9d6b', C: '#4a7fd6' }
const NAME: Record<string, string> = { A: 'Adenin', T: 'Thymin', G: 'Guanin', C: 'Cytosin' }
const N = SEQ.length, RISE = 0.34, R = 1

/** Rechtsgängige Helix: rund 10,5 Basenpaare je Windung, Stränge antiparallel, große und kleine Furche. */
const angle = (i: number) => (i * 2 * Math.PI) / 10.5
const GROOVE = (150 * Math.PI) / 180

function build(rep: number) {
  const g = new THREE.Group(), labels: Label[] = []
  const opened = rep * N
  const y = (i: number) => (i - (N - 1) / 2) * RISE
  const pos = (i: number, strand: number) => new THREE.Vector3(R * Math.cos(-angle(i) + strand * GROOVE), y(i), R * Math.sin(-angle(i) + strand * GROOVE))
  // Links und rechts laufen nach dem Öffnen zwei Tochterdoppelstränge auseinander.
  const shift = (i: number, side: number) => { const d = Math.max(0, opened - i); return new THREE.Vector3(side * Math.min(1.75, d * 0.42), 0, 0) }
  const draw = (i: number, strand: number, side: number, fresh: boolean) => {
    const base = strand === 0 ? SEQ[i] : PAIR[SEQ[i]]
    const off = shift(i, side), p = pos(i, strand).add(off), q = pos(i, 1 - strand).add(off)
    const mid = p.clone().lerp(q, 0.5)
    const back = fresh ? '#d8a7dd' : strand ? '#8fa3bf' : '#b7c3d6'
    g.add(ball(0.15, back, p, fresh ? 'neu' : 'rueckgrat'), rod(p, mid, 0.075, COL[base], base))
    return p
  }
  const paths: Record<string, THREE.Vector3[]> = {}
  const add = (k: string, p: THREE.Vector3) => (paths[k] ??= []).push(p)
  for (let i = 0; i < N; i++) {
    const open = i < opened
    add('a', draw(i, 0, -1, false)); add('b', draw(i, 1, 1, false))
    if (open && opened - i > 1.2) { add('an', draw(i, 1, -1, true)); add('bn', draw(i, 0, 1, true)) }
  }
  const col: Record<string, string> = { a: '#b7c3d6', b: '#8fa3bf', an: '#d8a7dd', bn: '#d8a7dd' }
  for (const [k, ps] of Object.entries(paths)) {
    if (ps.length < 2) continue
    const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ps), ps.length * 6, 0.075, 8), new THREE.MeshStandardMaterial({ color: col[k], roughness: 0.5 }))
    m.userData.pick = k.endsWith('n') ? 'neu' : 'rueckgrat'
    g.add(m)
  }
  if (rep === 0) labels.push({ text: "5′", at: pos(0, 0).multiplyScalar(1.18) }, { text: "3′", at: pos(0, 1).multiplyScalar(1.18) }, { text: "3′", at: pos(N - 1, 0).multiplyScalar(1.18) }, { text: "5′", at: pos(N - 1, 1).multiplyScalar(1.18) })
  else {
    const k = Math.min(N - 1, Math.floor(opened))
    labels.push({ text: rep < 1 ? 'Replikationsgabel' : 'Zwei identische Moleküle', at: new THREE.Vector3(0, y(k) + 0.1, 0) })
    if (paths.an?.length) labels.push({ text: 'neuer Strang', at: paths.an[0].clone().setX(paths.an[0].x - 0.3) }, { text: 'neuer Strang', at: paths.bn[0].clone().setX(paths.bn[0].x + 0.3) })
  }
  return { object: g, labels }
}
const INFO: Record<string, string> = {
  rueckgrat: 'Rückgrat aus Zucker (Desoxyribose) und Phosphat. Es hält den Strang zusammen und trägt keine Information.',
  neu: 'Neu gebildeter Strang. Er entsteht komplementär zum alten Strang. Jedes Tochtermolekül behält einen alten Strang: Die Replikation ist semikonservativ.',
}
export function Dna() {
  const [rep, setRep] = useState(0)
  const [labels, setLabels] = useState(true)
  const [spin, setSpin] = useState(false)
  const [sel, setSel] = useState<string | null>(null)
  return (
    <div className="body">
      <Stage3D aria="Drehbares Modell einer DNA-Doppelhelix" build={() => build(rep)} deps={[rep]} distance={11} height={460} labels={labels} spin={spin} onPick={setSel} />
      <div className="controls">
        <Slider label="Replikation" value={Math.round(rep * 100)} min={0} max={100} step={2} unit="%" digits={0} onChange={(v) => setRep(v / 100)} />
        <div className="row wrap" style={{ gap: 6 }}>{Object.entries(COL).map(([b, c]) => <button key={b} className="chip" aria-pressed={sel === b} style={{ minHeight: 34 }} onClick={() => setSel(b)}><i style={{ width: 11, height: 11, borderRadius: 6, background: c }} />{NAME[b]}</button>)}</div>
        <p role="status" style={{ minHeight: 96, fontSize: '.95rem' }}>{!sel ? 'Tippe auf einen Baustein, um mehr zu erfahren.' : INFO[sel] ?? `${NAME[sel]} (${sel}) paart mit ${NAME[PAIR[sel]]} (${PAIR[sel]}). Zwischen ihnen wirken ${'AT'.includes(sel) ? 'zwei' : 'drei'} Wasserstoffbrücken.`}</p>
        <Toggle label="Beschriftung" value={labels} onChange={setLabels} /><Toggle label="Langsam drehen" value={spin} onChange={setSpin} />
      </div>
    </div>
  )
}
