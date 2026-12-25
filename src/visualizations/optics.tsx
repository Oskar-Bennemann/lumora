import { useEffect, useRef, useState } from 'react'
import { criticalAngle, maximum, rad, refract, slits, wavelengthColor } from '../simulations/physics'
import { Icon } from '../design-system/Icon'
import { de, Readout, Seg, Slider, Toggle } from '../design-system/ui'
import { Arrow, Curve, Plot, useClock, Svg } from './Plot'

export function Ripple() {
  const [d, setD] = useState(3), [l, setL] = useState(1), [phase, setPhase] = useState(false), [lines, setLines] = useState(true)
  const c = useClock(), cv = useRef<HTMLCanvasElement>(null)
  const W = 200, H = 150, S = 16 // Bildpunkte je Zentimeter
  useEffect(() => {
    const x = cv.current?.getContext('2d'); if (!x) return
    const img = x.createImageData(W, H), k = (2 * Math.PI) / l, w = 2 * Math.PI * 0.8
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
      const X = (i - W / 2) / S, Y = (H - 4 - j) / S
      const r1 = Math.hypot(X + d / 2, Y), r2 = Math.hypot(X - d / 2, Y)
      const v = (Math.sin(k * r1 - w * c.t) / Math.sqrt(1 + r1 * 0.35) + Math.sin(k * r2 - w * c.t + (phase ? Math.PI : 0)) / Math.sqrt(1 + r2 * 0.35)) / 2, o = (j * W + i) * 4
      img.data[o] = 40 + 55 * (v + 1); img.data[o + 1] = 92 + 72 * (v + 1); img.data[o + 2] = 160 + 47 * (v + 1); img.data[o + 3] = 255
    }
    x.putImageData(img, 0, 0)
  }, [d, l, phase, c.t])
  // Hyperbeläste mit festem Gangunterschied; Quellen in den Brennpunkten.
  const branch = (delta: number) => { const a = delta / 2, f = d / 2, b = Math.sqrt(Math.max(f * f - a * a, 0)); let p = ''; for (let y = 0; y <= 9; y += 0.3) { const X = b > 0 ? a * Math.sqrt(1 + (y / b) ** 2) : 0; p += `${p ? 'L' : 'M'}${100 + X * S} ${146 - y * S}` } return p }
  const ks: number[] = []; for (let k = -8; k <= 8; k++) if (Math.abs((k + (phase ? 0.5 : 0)) * l) < d) ks.push(k + (phase ? 0.5 : 0))
  return (
    <div className="body" ref={c.box}>
      <div style={{ position: 'relative' }}><canvas ref={cv} width={W} height={H} style={{ width: '100%', display: 'block' }} role="img" aria-label="Überlagerung zweier Kreiswellen" />
        <svg viewBox="0 0 200 150" style={{ position: 'absolute', inset: 0, width: '100%' }} aria-hidden>{lines && ks.map((k) => <path key={k} d={branch(k * l)} fill="none" stroke="#fff" strokeWidth={0.9} strokeDasharray="3 2" />)}{[-1, 1].map((q) => <circle key={q} cx={100 + (q * d * S) / 2} cy={146} r={2.6} fill="#ffc94d" stroke="#222" strokeWidth={0.5} />)}</svg></div>
      <div className="controls">
        <Slider label="Abstand der Erreger" value={d} min={0.5} max={8} step={0.25} unit="cm" onChange={setD} /><Slider label="Wellenlänge" value={l} min={0.5} max={3} step={0.1} unit="cm" onChange={setL} />
        <Toggle label="Linien maximaler Verstärkung" value={lines} onChange={setLines} /><Toggle label="Erreger schwingen gegenphasig" value={phase} onChange={setPhase} />
        <p className="small">Auf den weißen Linien unterscheiden sich die Wege zu beiden Erregern um {phase ? 'ein ungerades Vielfaches der halben Wellenlänge, weil die Erreger gegenphasig schwingen' : 'ein ganzzahliges Vielfaches der Wellenlänge'}. Dazwischen löschen sich die Wellen weitgehend aus.</p>
        <button className="btn" style={{ justifySelf: 'start' }} onClick={() => c.setOn(!c.on)}><Icon n={c.on ? 'pause' : 'play'} size={18} />{c.on ? 'Anhalten' : 'Abspielen'}</button>
      </div>
    </div>
  )
}
const MEDIA: [string, number][] = [['Luft', 1], ['Wasser', 1.33], ['Glas', 1.5], ['Diamant', 2.42]]
export function Refraction() {
  const [a, setA] = useState(40), [m1, setM1] = useState('Luft'), [m2, setM2] = useState('Glas')
  const n1 = MEDIA.find((m) => m[0] === m1)![1], n2 = MEDIA.find((m) => m[0] === m2)![1], b = refract(a, n1, n2), g = criticalAngle(n1, n2)
  const O = [300, 190], R = 170, pt = (ang: number, sx: number, sy: number, r = R) => [O[0] + sx * r * Math.sin(rad(ang)), O[1] + sy * r * Math.cos(rad(ang))] as const
  const [x1, y1] = pt(a, -1, -1), [xr, yr] = pt(a, 1, -1), t = b === null ? null : pt(b, 1, 1)
  // Anteil des reflektierten Lichts nach den Fresnel-Formeln (unpolarisiert).
  let refl = 1
  if (b !== null) { const ca = Math.cos(rad(a)), cb = Math.cos(rad(b)); refl = (((n1 * ca - n2 * cb) / (n1 * ca + n2 * cb)) ** 2 + ((n1 * cb - n2 * ca) / (n1 * cb + n2 * ca)) ** 2) / 2 }
  const arc = (ang: number, sx: number, sy: number) => { const [px, py] = pt(ang, sx, sy, 52); return `M${O[0]} ${O[1] + sy * 52}A52 52 0 0 ${sx * sy > 0 ? 0 : 1} ${px} ${py}` }
  const sel = (v: string, f: (s: string) => void, l: string) => <label className="small grow">{l}<select className="field" value={v} onChange={(e) => f(e.target.value)}>{MEDIA.map((m) => <option key={m[0]} value={m[0]}>{m[0]} (n = {de(m[1])})</option>)}</select></label>
  const op = (n: number) => 0.06 + (n - 1) * 0.28
  return (
    <div className="body">
      <Svg viewBox="0 0 600 380" role="img" aria-label="Lichtstrahl an einer Grenzfläche">
        <rect width={600} height={190} fill="var(--s1)" opacity={op(n1)} /><rect y={190} width={600} height={190} fill="var(--s1)" opacity={op(n2)} /><line x1={0} x2={600} y1={190} y2={190} stroke="var(--text-3)" strokeWidth={2} /><line x1={300} x2={300} y1={10} y2={370} stroke="var(--text-2)" strokeDasharray="6 6" />
        <text x={14} y={26} className="strong">{m1}</text><text x={14} y={368} className="strong">{m2}</text>
        <g opacity={Math.max(0.18, refl)}><Arrow x1={O[0]} y1={O[1]} x2={xr} y2={yr} color="var(--s2)" /></g>
        <Arrow x1={x1} y1={y1} x2={(x1 + O[0]) / 2} y2={(y1 + O[1]) / 2} color="var(--bad)" /><line x1={x1} y1={y1} x2={O[0]} y2={O[1]} stroke="var(--bad)" strokeWidth={3.4} />
        {t && <Arrow x1={O[0]} y1={O[1]} x2={t[0]} y2={t[1]} color="var(--bad)" />}
        <path d={arc(a, -1, -1)} fill="none" stroke="var(--text)" strokeWidth={2} /><text x={O[0] - 34} y={O[1] - 62} className="strong">α</text>{b !== null && <><path d={arc(b, 1, 1)} fill="none" stroke="var(--text)" strokeWidth={2} /><text x={O[0] + 12} y={O[1] + 74} className="strong">β</text></>}
      </Svg>
      <div className="controls">
        <div className="row">{sel(m1, setM1, 'Oben')}{sel(m2, setM2, 'Unten')}</div>
        <Slider label="Einfallswinkel α" value={a} min={0} max={89} step={1} unit="°" onChange={setA} />
        <Readout items={[['Brechungswinkel β', b === null ? 'keiner' : de(b, 1) + '°'], ['Reflektiertes Licht', de(refl * 100, 0) + ' %'], ['Grenzwinkel', g === null ? 'keiner' : de(g, 1) + '°']]} />
        <p role="status" className="small">{b === null ? 'Totalreflexion: Das Licht bleibt vollständig im optisch dichteren Stoff. So funktionieren Lichtleiter.' : n1 === n2 ? 'Gleicher Stoff: Der Strahl läuft geradeaus.' : n2 > n1 ? 'Im optisch dichteren Stoff ist das Licht langsamer. Der Strahl wird zum Lot hin gebrochen.' : 'Im optisch dünneren Stoff ist das Licht schneller. Der Strahl wird vom Lot weg gebrochen.'}</p>
      </div>
    </div>
  )
}
export function Slits() {
  const [l, setL] = useState(633), [b, setB] = useState(20), [e, setE] = useState(2), [k, setK] = useState<'2' | '20'>('2')
  const N = +k, w = 3e-6, lam = l * 1e-9, bb = b * 1e-6, half = 0.3, I = (x: number) => slits(x / 100, e, lam, bb, w, N), col = wavelengthColor(l), s1 = maximum(1, lam, bb, e)
  const cv = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const x = cv.current?.getContext('2d'); if (!x) return
    x.fillStyle = '#07080a'; x.fillRect(0, 0, 1200, 60)
    x.fillStyle = col
    for (let i = 0; i < 1200; i++) { let m = 0; for (let j = 0; j < 6; j++) m = Math.max(m, slits((((i + j / 6) / 1200) * 2 - 1) * half, e, lam, bb, w, N)); x.globalAlpha = Math.min(1, m ** 0.6); x.fillRect(i, 0, 1, 60) }
    x.globalAlpha = 1
  }, [l, b, e, k])
  return (
    <div className="body">
      <div><canvas ref={cv} width={1200} height={60} role="img" aria-label="Schirmbild" style={{ display: 'block', height: 70, width: 'calc(100% - 10.6%)', marginLeft: '8.1%' }} />
        <Plot label="Helligkeit auf dem Schirm" x={[-half * 100, half * 100]} y={[0, 1.05]} xl="Ort auf dem Schirm in cm" yl="Helligkeit (relativ)" h={300} ny={4}>{(s) => <><Curve s={s} f={I} n={2400} width={1.8} />{s1 !== null && s1 < half && <g><line x1={s.X(0)} x2={s.X(s1 * 100)} y1={s.Y(1.01)} y2={s.Y(1.01)} stroke="var(--s2)" strokeWidth={3} /><text x={s.X(s1 * 50)} y={s.Y(0.92)} textAnchor="middle" className="strong">s₁</text></g>}</>}</Plot></div>
      <div className="controls">
        <Seg label="Anordnung" value={k} onChange={setK} options={[['2', 'Doppelspalt'], ['20', 'Gitter, 20 Spalte']]} />
        <Slider label="Wellenlänge λ" value={l} min={400} max={700} step={1} unit="nm" onChange={setL} /><Slider label="Spaltabstand b" value={b} min={8} max={60} step={1} unit="µm" onChange={setB} /><Slider label="Abstand zum Schirm e" value={e} min={0.5} max={4} step={0.1} unit="m" onChange={setE} />
        <Readout items={[['1. Maximum s₁', s1 === null ? '–' : de(s1 * 100, 2) + ' cm'], ['Winkel α₁', de((Math.asin(lam / bb) * 180) / Math.PI, 2) + '°']]} />
        <p className="small">Prüfe selbst: sin α₁ = λ / b und tan α₁ = s₁ / e. Mehr Spalte machen die Maxima schärfer, ihre Lage bleibt gleich. Jeder Spalt ist 3 µm breit, deshalb werden äußere Maxima schwächer.</p>
      </div>
    </div>
  )
}
