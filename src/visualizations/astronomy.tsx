import { useState } from 'react'
import { starRadius } from '../simulations/physics'
import { de, Readout, Toggle } from '../design-system/ui'
import { Svg } from './Plot'

/** Gerundete Werte: Temperatur in K, Leuchtkraft in Sonnenleuchtkräften. */
const STARS: [string, number, number, string][] = [
  ['Sonne', 5772, 1, 'Hauptreihenstern'], ['Sirius A', 9900, 25, 'Hauptreihenstern'], ['Wega', 9600, 40, 'Hauptreihenstern'], ['Spica', 25000, 20000, 'heißer, massereicher Stern'], ['Alpha Centauri B', 5260, 0.5, 'Hauptreihenstern'], ['Barnards Stern', 3200, 0.0035, 'Roter Zwerg, Hauptreihe'], ['Proxima Centauri', 3000, 0.0017, 'Roter Zwerg, Hauptreihe'],
  ['Arktur', 4290, 170, 'Roter Riese'], ['Aldebaran', 3900, 440, 'Roter Riese'], ['Beteigeuze', 3600, 100000, 'Roter Überriese'], ['Rigel', 12000, 120000, 'Blauer Überriese'], ['Sirius B', 25000, 0.026, 'Weißer Zwerg'], ['Prokyon B', 7740, 0.0005, 'Weißer Zwerg'],
]
const PATH: [number, number, string][] = [[5600, 0.7, 'Beginn auf der Hauptreihe'], [5772, 1, 'heute, 4,6 Mrd. Jahre'], [5700, 2, 'Ende der Hauptreihe'], [4900, 3, 'Ausdehnung'], [3100, 2300, 'Roter Riese'], [90000, 1500, 'Kern liegt frei'], [25000, 0.05, 'Weißer Zwerg'], [8000, 0.0003, 'kühlt langsam aus']]
const W = 640, H = 430, X = (T: number) => 58 + ((Math.log10(45000) - Math.log10(Math.min(T, 45000))) / (Math.log10(45000) - Math.log10(2500))) * (W - 78), Y = (L: number) => 24 + ((6 - Math.log10(L)) / 10) * (H - 72)
const color = (T: number) => (T > 20000 ? '#8fb2ff' : T > 9000 ? '#c3d4ff' : T > 6500 ? '#f4f2ea' : T > 5300 ? '#ffe08a' : T > 4000 ? '#ffb163' : '#ff7a4d')
export function HRD() {
  const [i, setI] = useState(0), [path, setPath] = useState(false)
  const s = STARS[i], R = starRadius(s[2], s[1])
  return (
    <div className="body">
      <Svg viewBox={`0 0 ${W} ${H}`} role="group" aria-label="Hertzsprung-Russell-Diagramm" style={{ background: '#0d1120' }}>
        {[-4, -2, 0, 2, 4, 6].map((e) => <g key={e}><line x1={58} x2={W - 20} y1={Y(10 ** e)} y2={Y(10 ** e)} stroke="#29304a" /><text x={50} y={Y(10 ** e) + 4} textAnchor="end" style={{ fill: '#aeb7d4' }}>10{['⁻⁴', '⁻²', '⁰', '²', '⁴', '⁶'][(e + 4) / 2]}</text></g>)}
        {[40000, 20000, 10000, 6000, 3000].map((T) => <g key={T}><line y1={24} y2={H - 48} x1={X(T)} x2={X(T)} stroke="#29304a" /><text x={X(T)} y={H - 30} textAnchor="middle" style={{ fill: '#aeb7d4' }}>{T.toLocaleString('de-DE')}</text></g>)}
        <text x={W - 20} y={H - 10} textAnchor="end" style={{ fill: '#e6eaf8' }}>Oberflächentemperatur in K (nach links steigend)</text><text x={62} y={17} style={{ fill: '#e6eaf8' }}>Leuchtkraft in Sonnenleuchtkräften</text>
        <path d={`M${X(42000)} ${Y(3e5)}C${X(15000)} ${Y(900)} ${X(7500)} ${Y(9)} ${X(5772)} ${Y(1)}S${X(3600)} ${Y(0.02)} ${X(2700)} ${Y(0.0006)}`} fill="none" stroke="#6d86c9" strokeOpacity={0.28} strokeWidth={40} strokeLinecap="round" />
        <text x={X(16000)} y={Y(12)} style={{ fill: '#8fa3d8' }}>Hauptreihe</text><text x={X(4700)} y={Y(3000)} style={{ fill: '#8fa3d8' }}>Rote Riesen</text><text x={X(17000)} y={Y(0.002)} style={{ fill: '#8fa3d8' }}>Weiße Zwerge</text>
        {path && <g><polyline fill="none" stroke="#ffc94d" strokeWidth={2.5} strokeDasharray="7 5" points={PATH.map(([T, L]) => `${X(T)},${Y(L)}`).join(' ')} />{PATH.map(([T, L, n], j) => [0, 2, 4, 5, 7].includes(j) && <text key={n} x={X(T) + (j === 5 ? 6 : 8)} y={Y(L) + (j === 5 ? -10 : j === 4 ? -10 : 18)} style={{ fill: '#ffd98a', fontSize: 'calc(12px * var(--k, 1))' }}>{n}</text>)}</g>}
        {STARS.map(([n, T, L], j) => { const r = Math.max(4, Math.min(15, 6 + 3 * Math.log10(starRadius(L, T)))); return <g key={n} role="button" tabIndex={0} aria-label={n} aria-pressed={i === j} onClick={() => setI(j)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setI(j) } }} style={{ cursor: 'pointer' }}><circle cx={X(T)} cy={Y(L)} r={20} fill="transparent" /><circle cx={X(T)} cy={Y(L)} r={r} fill={color(T)} stroke={i === j ? '#ffc94d' : 'none'} strokeWidth={3} />{i === j && <text x={X(T) + (T < 3400 ? -r - 6 : r + 6)} textAnchor={T < 3400 ? 'end' : 'start'} y={Y(L) + 4} style={{ fill: '#fff', fontWeight: 650 }}>{n}</text>}</g> })}
      </Svg>
      <div className="controls">
        <label className="small">Stern<select className="field" value={i} onChange={(e) => setI(+e.target.value)}>{STARS.map((x, j) => <option key={x[0]} value={j}>{x[0]}</option>)}</select></label>
        <b>{s[3]}</b>
        <Readout items={[['Temperatur', s[1].toLocaleString('de-DE') + ' K'], ['Leuchtkraft', s[2].toLocaleString('de-DE', { maximumFractionDigits: 4 }) + ' L☉'], ['Radius (berechnet)', (R < 0.1 ? de(R, 3) : R < 10 ? de(R, 1) : de(R, 0)) + ' R☉']]} />
        <svg viewBox="0 0 220 90" role="img" aria-label="Größenvergleich mit der Sonne">{(() => { const m = 40 / Math.max(R, 1); return <><circle cx={52} cy={45} r={Math.max(m, 0.8)} fill="#ffe08a" stroke="var(--text-3)" strokeWidth={0.5} /><circle cx={160} cy={45} r={Math.max(m * R, 0.8)} fill={color(s[1])} stroke="var(--text-3)" strokeWidth={0.5} /></> })()}</svg><p className="small">Links die Sonne, rechts {s[0]} im gleichen Maßstab (Punkte unter Bildschirmgröße werden als kleinster Punkt gezeigt).</p>
        <Toggle label="Entwicklungsweg der Sonne" value={path} onChange={setPath} />
      </div>
    </div>
  )
}
