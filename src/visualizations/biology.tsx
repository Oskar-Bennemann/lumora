import { useMemo, useRef, useState } from 'react'
import { codon, cross, seeded, selectionStep, transcribe, translate } from '../simulations/biology'
import { Icon } from '../design-system/Icon'
import { de, Readout, Seg, Slider } from '../design-system/ui'
import { Curve, Plot, Svg } from './Plot'

const COL: Record<string, string> = { A: '#e2703a', T: '#c99a1e', U: '#c04f9b', G: '#3f9d6b', C: '#4a7fd6' }
const START = 'TACCACGTGAACTGAGGACTCATT'
export function ProteinSynthesis() {
  const [dna, setDna] = useState(START)
  const [step, setStep] = useState(0)
  const n = dna.length, codons = n / 3
  const max = n + codons
  const mrna = transcribe(dna), done = Math.min(step, n), tl = Math.max(0, step - n)
  const chain = translate(mrna), orig = translate(transcribe(START))
  const flip = (i: number) => { const b = 'ATGC'; setDna(dna.slice(0, i) + b[(b.indexOf(dna[i]) + 1) % 4] + dna.slice(i + 1)) }
  const next = () => setStep(step < n ? Math.min(n, (Math.floor(step / 3) + 1) * 3) : Math.min(max, step + 1))
  const stopAt = [...Array(codons).keys()].find((i) => codon(mrna.slice(i * 3, i * 3 + 3)) === 'Stopp') ?? codons
  const cell = (b: string, k: number, on: boolean, click?: () => void, hot?: boolean) => (
    <button key={k} disabled={!click} onClick={click} aria-label={click ? `Base ${k + 1}: ${b}, ändern` : b} style={{ width: 34, height: 40, borderRadius: 8, fontWeight: 700, color: '#fff', background: on ? COL[b] : 'var(--surface-3)', outline: hot ? '3px solid var(--c)' : undefined, marginRight: k % 3 === 2 ? 9 : 0, flex: 'none', opacity: 1 }}>{on ? b : ''}</button>
  )
  const same = JSON.stringify(chain) === JSON.stringify(orig)
  return (
    <div className="controls">
      <div className="scroll"><div style={{ display: 'grid', gap: 8, width: 'max-content', padding: 4 }}>
        <span className="small">DNA, codogener Strang (3' → 5'). Tippe auf eine Base, um eine Mutation auszulösen.</span>
        <div className="row" style={{ gap: 2 }}>{[...dna].map((b, i) => cell(b, i, true, () => flip(i), b !== START[i]))}</div>
        <span className="small">mRNA (5' → 3')</span>
        <div className="row" style={{ gap: 2 }}>{[...mrna].map((b, i) => cell(b, i, i < done, undefined, tl > 0 && Math.floor(i / 3) === tl - 1))}</div>
        <span className="small">Aminosäurekette</span>
        <div className="row" style={{ gap: 2, minHeight: 42 }}>{[...Array(codons).keys()].map((i) => { const a = codon(mrna.slice(i * 3, i * 3 + 3)); const vis = i < tl && i <= stopAt; return <span key={i} style={{ width: 106, marginRight: 11, height: 40, borderRadius: 20, display: 'grid', placeItems: 'center', fontWeight: 650, background: vis ? (a === 'Stopp' ? 'var(--bad-bg)' : 'color-mix(in srgb, var(--c) 18%, transparent)') : 'transparent', color: a === 'Stopp' ? 'var(--bad)' : 'var(--c)' }}>{vis ? a : ''}</span> })}</div>
      </div></div>
      <div className="row wrap"><button className="btn primary" disabled={step >= max} onClick={next}>{step < n ? 'Transkription: nächstes Triplett' : 'Translation: nächstes Codon'}</button><button className="btn" onClick={() => setStep(max)}>Bis zum Ende</button><button className="btn" onClick={() => { setStep(0); setDna(START) }}><Icon n="reset" size={18} />Zurücksetzen</button></div>
      <p role="status" className="small">{dna === START ? (step < n ? 'Im Zellkern schreibt die RNA-Polymerase den codogenen Strang in mRNA um. Statt Thymin wird Uracil eingebaut.' : tl === 0 ? 'Die mRNA ist fertig und wandert zu den Ribosomen.' : 'Am Ribosom bringt je eine tRNA die passende Aminosäure zu jedem Codon.')
        : !chain.length ? 'Das Startcodon AUG fehlt. Es entsteht kein Protein.' : same ? 'Stumme Mutation: Das Codon hat sich geändert, die Aminosäurekette nicht.' : chain.length < orig.length ? `Vorzeitiges Stoppcodon: Die Kette endet nach ${chain.length} Aminosäuren.` : `Veränderte Kette: ${orig.map((a, i) => (a !== chain[i] ? `${a} → ${chain[i]}` : '')).filter(Boolean).join(', ')}.`}</p>
    </div>
  )
}

type Chr = { x: number; y: number; c: 0 | 1; big: boolean; two: boolean; swap?: boolean; flipSwap?: boolean }
type Phase = { name: string; text: string; cells: { x: number; y: number; r: number }[]; chr: Chr[]; plate?: [number, number, number][] }
const P = 0, M = 1
const one = [{ x: 320, y: 130, r: 105 }]
const c = (x: number, y: number, col: 0 | 1, big: boolean, two = true, swap = false, flipSwap = false): Chr => ({ x, y, c: col, big, two, swap, flipSwap })
const MITOSE: Phase[] = [
  { name: 'Interphase', text: 'Die DNA wurde verdoppelt. Jedes Chromosom besteht jetzt aus zwei gleichen Chromatiden. Diese Modellzelle hat vier Chromosomen: zwei vom Vater (blau), zwei von der Mutter (orange).', cells: one, chr: [c(270, 95, P, true), c(365, 160, M, true), c(350, 85, P, false), c(285, 170, M, false)] },
  { name: 'Metaphase', text: 'Alle vier Chromosomen ordnen sich einzeln in der Äquatorialebene an.', cells: one, chr: [c(320, 60, P, true), c(320, 110, M, false), c(320, 152, P, false), c(320, 200, M, true)] },
  { name: 'Anaphase', text: 'Die Chromatiden jedes Chromosoms werden getrennt und zu den Polen gezogen.', cells: one, chr: [...[270, 370].flatMap((x) => [c(x, 62, P, true, false), c(x, 110, M, false, false), c(x, 150, P, false, false), c(x, 198, M, true, false)])] },
  { name: 'Ergebnis', text: 'Zwei Tochterzellen mit je vier Ein-Chromatid-Chromosomen. Beide sind erbgleich mit der Ausgangszelle.', cells: [{ x: 210, y: 130, r: 88 }, { x: 430, y: 130, r: 88 }], chr: [210, 430].flatMap((x) => [c(x - 30, 100, P, true, false), c(x + 32, 105, M, false, false), c(x - 20, 172, P, false, false), c(x + 30, 160, M, true, false)]) },
]
const MEIOSE: Phase[] = [
  MITOSE[0],
  { name: 'Prophase I', text: 'Homologe Chromosomen lagern sich paarweise zusammen. Dabei können sie Abschnitte austauschen (Crossing-over). Das mischt väterliche und mütterliche Allele.', cells: one, chr: [c(300, 88, P, true, true, true), c(338, 88, M, true, true, true), c(300, 178, P, false), c(338, 178, M, false)] },
  { name: 'Anaphase I', text: 'Die homologen Chromosomen werden getrennt. Welches Chromosom zu welchem Pol wandert, ist Zufall. Der Chromosomensatz wird halbiert.', cells: one, chr: [c(258, 90, P, true, true, true), c(382, 90, M, true, true, true), c(382, 178, P, false), c(258, 178, M, false)] },
  { name: 'Nach Meiose I', text: 'Zwei Zellen mit je zwei Zwei-Chromatid-Chromosomen. Der Satz ist haploid.', cells: [{ x: 210, y: 130, r: 88 }, { x: 430, y: 130, r: 88 }], chr: [c(192, 100, P, true, true, true), c(230, 170, M, false), c(412, 100, M, true, true, true), c(450, 170, P, false)] },
  { name: 'Ergebnis', text: 'In der Meiose II trennen sich die Chromatiden. Es entstehen vier haploide Keimzellen. Keine gleicht der anderen.', cells: [100, 247, 394, 541].map((x) => ({ x, y: 130, r: 66 })), chr: [c(85, 105, P, true, false), c(115, 160, M, false, false), c(232, 105, P, true, false, true), c(262, 160, M, false, false), c(379, 105, M, true, false), c(409, 160, P, false, false), c(526, 105, M, true, false, true), c(556, 160, P, false, false)] },
]
const CC = ['var(--s1)', 'var(--s2)']
function Chromosome({ k }: { k: Chr }) {
  const h = k.big ? 25 : 15
  const arm = (dx: number, sw: boolean) => <g key={dx}><line x1={k.x + dx} x2={k.x + dx * 0.4} y1={k.y - h} y2={k.y} stroke={CC[k.c]} strokeWidth={8} strokeLinecap="round" /><line x1={k.x + dx * 0.4} x2={k.x + dx} y1={k.y} y2={k.y + h} stroke={CC[k.c]} strokeWidth={8} strokeLinecap="round" />{sw && <line x1={k.x + dx * 0.84} x2={k.x + dx} y1={k.y + h * 0.6} y2={k.y + h} stroke={CC[1 - k.c]} strokeWidth={8} strokeLinecap="round" />}</g>
  return <g>{k.two ? [arm(-7, k.c === 1 && !!k.swap), arm(7, k.c === 0 && !!k.swap)] : arm(0, !!k.swap)}<circle cx={k.x} cy={k.y} r={3.5} fill="var(--surface)" /></g>
}
export function CellDivision() {
  const [kind, setKind] = useState<'mitose' | 'meiose'>('meiose')
  const [i, setI] = useState(0)
  const ps = kind === 'mitose' ? MITOSE : MEIOSE, p = ps[i]
  return (
    <div>
      <div style={{ padding: '0 18px' }}><Seg label="Teilungsart" value={kind} onChange={(k) => { setKind(k); setI(0) }} options={[['mitose', 'Mitose'], ['meiose', 'Meiose']]} /></div>
      <Svg viewBox="0 0 640 260" role="img" aria-label={`${kind}: ${p.name}`}>
        {p.cells.map((z, j) => <circle key={j} cx={z.x} cy={z.y} r={z.r} fill="color-mix(in srgb, var(--c) 9%, transparent)" stroke="var(--c)" strokeWidth={2} />)}
        {p.name.includes('phase I') || p.name === 'Metaphase' || p.name === 'Anaphase' ? <line x1={320} x2={320} y1={28} y2={232} stroke="var(--text-3)" strokeDasharray="4 6" /> : null}
        {p.chr.map((k, j) => <Chromosome key={j} k={k} />)}
      </Svg>
      <div className="controls">
        <div className="row between"><button className="btn" disabled={i === 0} onClick={() => setI(i - 1)}>Zurück</button><b>{i + 1}/{ps.length} {p.name}</b><button className="btn primary" disabled={i === ps.length - 1} onClick={() => setI(i + 1)}>Weiter</button></div>
        <p role="status" style={{ minHeight: 78 }}>{p.text}</p>
      </div>
    </div>
  )
}

export function Punnett() {
  const [mode, setMode] = useState<'dom' | 'inter'>('dom')
  const [p1, setP1] = useState('Aa'), [p2, setP2] = useState('Aa')
  const [count, setCount] = useState<Record<string, number>>({})
  const rnd = useRef(seeded(Date.now()))
  const colour = (g: string) => (g === 'aa' ? 'var(--surface)' : g === 'AA' || mode === 'dom' ? '#b0305f' : '#e79ab6')
  const name = (g: string) => (g === 'aa' ? 'weiß' : g === 'AA' || mode === 'dom' ? 'rot' : 'rosa')
  const geno = cross(p1, p2), pheno: Record<string, number> = {}
  for (const [g, p] of Object.entries(geno)) pheno[name(g)] = (pheno[name(g)] ?? 0) + p
  const total = Object.values(count).reduce((a, b) => a + b, 0)
  const breed = (n: number) => { const c = { ...count }; for (let i = 0; i < n; i++) { const g = [p1[+(rnd.current() < 0.5)], p2[+(rnd.current() < 0.5)]].sort().join(''); c[name(g)] = (c[name(g)] ?? 0) + 1 } setCount(c) }
  const pick = (f: (v: string) => void) => (v: string) => { f(v); setCount({}) }
  const flower = (g: string, x: number, y: number) => <g transform={`translate(${x} ${y})`}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-15} rx={9.5} ry={14} transform={`rotate(${a})`} fill={colour(g)} stroke="#7d2a48" strokeWidth={1} />)}<circle r={6.5} fill="#e8b93c" /></g>
  const opts: [string, string][] = [['AA', 'AA'], ['Aa', 'Aa'], ['aa', 'aa']]
  return (
    <div className="body">
      <Svg viewBox="0 0 440 380" role="img" aria-label="Kreuzungsschema">
        <text x={240} y={20} textAnchor="middle" className="strong">Keimzellen Elternteil 1</text>
        {[...p1].map((a, i) => <text key={i} x={170 + i * 140} y={52} textAnchor="middle" style={{ fontSize: 'calc(24px * var(--k, 1))', fontWeight: 700, fill: 'var(--c)' }}>{a}</text>)}
        <text x={20} y={230} transform="rotate(-90 20 230)" textAnchor="middle" className="strong">Keimzellen Elternteil 2</text>
        {[...p2].map((b, j) => <g key={j}><text x={62} y={142 + j * 140} textAnchor="middle" style={{ fontSize: 'calc(24px * var(--k, 1))', fontWeight: 700, fill: 'var(--c)' }}>{b}</text>
          {[...p1].map((a, i) => { const g = [a, b].sort().join(''); return <g key={i}><rect x={103 + i * 140} y={68 + j * 140} width={134} height={134} rx={14} fill="var(--surface-2)" />{flower(g, 170 + i * 140, 118 + j * 140)}<text x={170 + i * 140} y={184 + j * 140} textAnchor="middle" className="strong" style={{ fontSize: 'calc(18px * var(--k, 1))' }}>{g}</text></g> })}</g>)}
      </Svg>
      <div className="controls">
        <Seg label="Erbgang" value={mode} onChange={(m) => { setMode(m); setCount({}) }} options={[['dom', 'dominant-rezessiv'], ['inter', 'intermediär']]} />
        <div className="row between">Elternteil 1<Seg label="Elternteil 1" value={p1} onChange={pick(setP1)} options={opts} /></div>
        <div className="row between">Elternteil 2<Seg label="Elternteil 2" value={p2} onChange={pick(setP2)} options={opts} /></div>
        <table><thead><tr><th>Phänotyp</th><th>erwartet</th><th>gezählt</th></tr></thead><tbody>{Object.entries(pheno).map(([k, p]) => <tr key={k}><td>{k}</td><td>{de(p * 100, 0)} %</td><td>{total ? `${count[k] ?? 0} (${de(((count[k] ?? 0) / total) * 100, 1)} %)` : '–'}</td></tr>)}</tbody></table>
        <div className="row wrap"><button className="btn primary" onClick={() => breed(10)}>10 Nachkommen</button><button className="btn" onClick={() => breed(1000)}>1000 Nachkommen</button></div>
        <p className="small">Die Prozente sind Wahrscheinlichkeiten. Bei wenigen Nachkommen weicht das Ergebnis oft deutlich ab.</p>
      </div>
    </div>
  )
}

export function Selection() {
  const [bg, setBg] = useState<'dunkel' | 'hell'>('dunkel')
  const [s, setS] = useState(0.3)
  const [size, setSize] = useState(200)
  const [run, setRun] = useState(0)
  const [hist, setHist] = useState([0.1])
  const rnd = useRef(seeded(7))
  const p = hist[hist.length - 1], dark = 1 - (1 - p) ** 2
  const go = (n: number) => { const h = [...hist]; for (let i = 0; i < n; i++) h.push(selectionStep(h[h.length - 1], bg === 'dunkel' ? 1 : 1 - s, bg === 'dunkel' ? 1 - s : 1, size, rnd.current)); setHist(h) }
  const beetles = useMemo(() => { const r = seeded(run * 1000 + hist.length); return Array.from({ length: 60 }, () => ({ x: 14 + r() * 612, y: 14 + r() * 102, a: r() * 360, d: r() < dark })) }, [hist.length, dark, run])
  const gens = Math.max(20, hist.length - 1)
  return (
    <div className="body">
      <div>
        <Svg viewBox="0 0 640 130" role="img" aria-label="Käferpopulation"><rect width={640} height={130} fill={bg === 'dunkel' ? '#54483c' : '#dccfb4'} />
          {beetles.map((b, i) => <g key={i} transform={`translate(${b.x} ${b.y}) rotate(${b.a})`}><ellipse rx={8.5} ry={6} fill={b.d ? '#33291f' : '#ecdfc4'} stroke={b.d ? '#1d160f' : '#b09c74'} /><line x1={-8} x2={8} y1={0} y2={0} stroke={b.d ? '#1d160f' : '#b09c74'} /></g>)}</Svg>
        <Plot label="Anteil dunkler Käfer" x={[0, gens]} y={[0, 1]} xl="Generation" yl="Anteil" h={250} ny={4}>{(k) => <><Curve s={k} f={(x) => { const h = hist[Math.round(x)]; return x > hist.length - 0.5 || h === undefined ? NaN : 1 - (1 - h) ** 2 }} n={gens} /><Curve s={k} f={(x) => hist[Math.round(x)] ?? NaN} n={gens} color="var(--text-3)" dash="5 5" width={2} /></>}</Plot>
      </div>
      <div className="controls">
        <Seg label="Untergrund" value={bg} onChange={setBg} options={[['dunkel', 'Dunkler Boden'], ['hell', 'Heller Boden']]} />
        <Slider label="Selektionsnachteil der auffälligen Farbe" value={s * 100} min={0} max={80} step={5} unit="%" digits={0} onChange={(v) => setS(v / 100)} />
        <Slider label="Populationsgröße" value={size} min={10} max={1000} step={10} digits={0} onChange={setSize} />
        <Readout items={[['Generation', String(hist.length - 1)], ['Dunkle Käfer', de(dark * 100, 0) + ' %'], ['Allel „dunkel“', de(p * 100, 0) + ' %']]} />
        <div className="row wrap"><button className="btn primary" onClick={() => go(1)}>1 Generation</button><button className="btn" onClick={() => go(10)}>10 Generationen</button><button className="btn" aria-label="Zurücksetzen" onClick={() => { setHist([0.1]); setRun(run + 1) }}><Icon n="reset" size={18} /></button></div>
        <p className="small">Durchgezogen: Anteil dunkler Käfer. Gestrichelt: Häufigkeit des dominanten Allels. Stelle den Nachteil auf 0 % und die Population auf 10: Dann verändert nur noch der Zufall die Allele (Gendrift).</p>
      </div>
    </div>
  )
}
