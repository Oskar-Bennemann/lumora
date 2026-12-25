import { useMemo, useState } from 'react'
import { Toggle } from '../design-system/ui'
import { ball, rod, Stage3D, THREE, type Label } from './Stage3D'

type V3 = [number, number, number]
interface Mol { name: string; formula: string; text: string; atoms: [string, ...V3, string?][]; bonds: [number, number, number?][]; groups: Record<string, string> }
const EL: Record<string, { c: string; r: number; n: string; en: string }> = { H: { c: '#f2f3f5', r: 0.25, n: 'Wasserstoff', en: '2,2' }, C: { c: '#3d4148', r: 0.36, n: 'Kohlenstoff', en: '2,6' }, O: { c: '#d8433a', r: 0.35, n: 'Sauerstoff', en: '3,4' }, N: { c: '#3f63d8', r: 0.35, n: 'Stickstoff', en: '3,0' } }
/** Idealisierte Geometrie: Zickzack-Kette mit 1,5 Å, Tetraederwinkel an sp³-, 120° an sp²-Atomen. */
const S = 1.25, Y = 0.42
const zig = (i: number): V3 => [i * S, i % 2 ? Y : -Y, 0]
const ch2 = (p: V3, up: boolean): [string, ...V3][] => { const d = up ? 0.62 : -0.62; return [['H', p[0], p[1] + d, 0.88], ['H', p[0], p[1] + d, -0.88]] }
const MOLS: Record<string, Mol> = (() => {
  const c0 = zig(0), c1 = zig(1), o2 = zig(2)
  const ch3: [string, ...V3][] = [['H', c0[0] - 0.95, c0[1] + 0.48, 0], ...ch2(c0, false)]
  const ester = () => {
    // Ethansäureethylester: CH3-CO-O-CH2-CH3
    const p = [0, 1, 2, 3, 4].map(zig)
    const a: Mol['atoms'] = [['C', ...p[0]], ['C', ...p[1], 'ester'], ['O', ...p[2], 'ester'], ['C', ...p[3]], ['C', ...p[4]], ['O', p[1][0], p[1][1] + 1.2, 0, 'ester'], ['H', p[0][0] - 0.95, p[0][1] + 0.48, 0], ...ch2(p[0], false), ...ch2(p[3], true), ['H', p[4][0] + 0.95, p[4][1] + 0.48, 0], ...ch2(p[4], false)]
    return { a, b: [[0, 1], [1, 2], [2, 3], [3, 4], [1, 5, 2], [0, 6], [0, 7], [0, 8], [3, 9], [3, 10], [4, 11], [4, 12], [4, 13]] as Mol['bonds'] }
  }
  const e = ester()
  return {
    ethanol: { name: 'Ethanol', formula: 'C₂H₅OH', text: 'Die Hydroxygruppe macht das Molekül polar. Deshalb löst sich Ethanol gut in Wasser.', atoms: [['C', ...c0], ['C', ...c1], ['O', ...o2, 'oh'], ['H', o2[0] + 0.86, o2[1] + 0.42, 0, 'oh'], ...ch3, ...ch2(c1, true)], bonds: [[0, 1], [1, 2], [2, 3], [0, 4], [0, 5], [0, 6], [1, 7], [1, 8]], groups: { oh: 'Hydroxygruppe –OH: funktionelle Gruppe der Alkohole.' } },
    ethansaeure: { name: 'Ethansäure (Essigsäure)', formula: 'CH₃COOH', text: 'Die Carboxygruppe kann ein Proton abgeben. Das macht die Verbindung zur Säure.', atoms: [['C', ...c0], ['C', ...c1, 'cooh'], ['O', ...o2, 'cooh'], ['H', o2[0] + 0.86, o2[1] + 0.42, 0, 'proton'], ['O', c1[0], c1[1] + 1.2, 0, 'cooh'], ...ch3], bonds: [[0, 1], [1, 2], [2, 3], [1, 4, 2], [0, 5], [0, 6], [0, 7]], groups: { cooh: 'Carboxygruppe –COOH: funktionelle Gruppe der Carbonsäuren.', proton: 'Dieses Wasserstoffatom kann als Proton (H⁺) abgegeben werden, zum Beispiel an ein Wassermolekül.' } },
    ester: { name: 'Ethansäureethylester', formula: 'CH₃COOC₂H₅', text: 'Entsteht aus Ethansäure und Ethanol. Die O–H-Bindung fehlt, deshalb verdunstet der Stoff leicht und mischt sich schlecht mit Wasser.', atoms: e.a, bonds: e.b, groups: { ester: 'Estergruppe –COO–: verbindet den Säurerest mit dem Alkoholrest.' } },
    glycin: { name: 'Glycin (Aminoethansäure)', formula: 'H₂N–CH₂–COOH', text: 'Die einfachste Aminosäure trägt Amino- und Carboxygruppe. Über beide Gruppen verknüpfen sich Aminosäuren zu Ketten. Gezeigt ist die ungeladene Form.', atoms: [['N', ...c0, 'nh2'], ['C', ...c1], ['C', ...o2, 'cooh'], ['O', ...zig(3), 'cooh'], ['O', o2[0], o2[1] - 1.2, 0, 'cooh'], ['H', zig(3)[0] + 0.86, zig(3)[1] - 0.42, 0, 'cooh'], ['H', c0[0] - 0.55, c0[1] - 0.35, 0.78, 'nh2'], ['H', c0[0] - 0.55, c0[1] - 0.35, -0.78, 'nh2'], ...ch2(c1, true)], bonds: [[0, 1], [1, 2], [2, 3], [2, 4, 2], [3, 5], [0, 6], [0, 7], [1, 8], [1, 9]], groups: { nh2: 'Aminogruppe –NH₂: reagiert mit der Carboxygruppe der nächsten Aminosäure zur Peptidgruppe.', cooh: 'Carboxygruppe –COOH.' } },
    ethen: { name: 'Ethen', formula: 'C₂H₄', text: 'Monomer des Polyethylens. Bei der Polymerisation öffnet sich die Doppelbindung.', atoms: [['C', -0.67, 0, 0, 'cc'], ['C', 0.67, 0, 0, 'cc'], ['H', -1.25, 0.95, 0], ['H', -1.25, -0.95, 0], ['H', 1.25, 0.95, 0], ['H', 1.25, -0.95, 0]], bonds: [[0, 1, 2], [0, 2], [0, 3], [1, 4], [1, 5]], groups: { cc: 'C=C-Doppelbindung: Hier verknüpfen sich die Monomere.' } },
    pe: { name: 'Polyethylen (Ausschnitt)', formula: '–(CH₂–CH₂)ₙ–', text: 'Aus vielen Ethenmolekülen entsteht eine lange Kette mit Einfachbindungen. Die Kette ist unpolar, deshalb ist Polyethylen wasserabweisend.', atoms: (() => { const a: Mol['atoms'] = []; for (let i = 0; i < 8; i++) a.push(['C', ...zig(i)]); for (let i = 0; i < 8; i++) a.push(...ch2(zig(i), i % 2 === 1)); return a })(), bonds: [...Array.from({ length: 7 }, (_, i) => [i, i + 1] as [number, number]), ...Array.from({ length: 8 }, (_, i) => [[i, 8 + 2 * i], [i, 9 + 2 * i]] as [number, number][]).flat()], groups: {} },
  }
})()
function build(m: Mol, group: string | null) {
  const g = new THREE.Group(), labels: Label[] = []
  const c = new THREE.Vector3(); m.atoms.forEach((a) => c.add(new THREE.Vector3(a[1], a[2], a[3]))); c.divideScalar(m.atoms.length)
  const p = m.atoms.map((a) => new THREE.Vector3(a[1], a[2], a[3]).sub(c))
  m.atoms.forEach((a, i) => { const hot = group && (a[4] === group || (group === 'cooh' && a[4] === 'proton')); g.add(ball(EL[a[0]].r, EL[a[0]].c, p[i], `${i}`, hot ? { emissive: new THREE.Color('#ffb020'), emissiveIntensity: 0.45 } : {})); labels.push({ text: a[0], ink: a[0] === 'H' ? '#15171c' : '#fff', at: p[i] }) })
  for (const [i, j, order = 1] of m.bonds) {
    const n = new THREE.Vector3().subVectors(p[j], p[i]).cross(new THREE.Vector3(0, 0, 1)).normalize().multiplyScalar(0.11)
    for (const k of order === 2 ? [-1, 1] : [0]) g.add(rod(p[i].clone().addScaledVector(n, k), p[j].clone().addScaledVector(n, k), order === 2 ? 0.06 : 0.09, '#9aa1ad'))
  }
  return { object: g, labels }
}
export function Molecules({ params }: { params: Record<string, string> }) {
  const [id, setId] = useState(params.start && MOLS[params.start] ? params.start : 'ethansaeure')
  const [sel, setSel] = useState<string | null>(null)
  const [labels, setLabels] = useState(true)
  const m = MOLS[id], atom = sel === null ? null : m.atoms[+sel]
  const group = atom?.[4] ?? null
  const ids = useMemo(() => (params.nur ? params.nur.split(',') : Object.keys(MOLS)), [params.nur])
  return (
    <div className="body">
      <Stage3D aria={`Molekülmodell ${m.name}`} build={() => build(m, group)} deps={[id, group]} distance={id === 'pe' ? 13 : 8} height={380} labels={labels} onPick={setSel} key={id === 'pe' ? 'pe' : 'm'} />
      <div className="controls">
        <label className="small">Molekül<select className="field" value={id} onChange={(e) => { setId(e.target.value); setSel(null) }}>{ids.map((k) => <option key={k} value={k}>{MOLS[k].name}</option>)}</select></label>
        <p><b>{m.formula}</b><br />{m.text}</p>
        <p role="status" className="small" style={{ minHeight: 84 }}>{atom ? <>{EL[atom[0]].n}, Elektronegativität {EL[atom[0]].en}. {group && m.groups[group]}</> : 'Tippe auf ein Atom. Gehört es zu einer funktionellen Gruppe, leuchtet die ganze Gruppe auf.'}</p>
        {Object.keys(m.groups).length > 0 && <div className="row wrap">{Object.keys(m.groups).map((k) => <button key={k} className="btn" onClick={() => setSel(String(m.atoms.findIndex((a) => a[4] === k)))}>{m.groups[k].split(/[:\s]/)[0] === 'Dieses' ? 'Saures H-Atom' : m.groups[k].split(/[:\s–]/)[0]} zeigen</button>)}</div>}
        <Toggle label="Elementsymbole" value={labels} onChange={setLabels} />
      </div>
    </div>
  )
}
