import { useEffect, useLayoutEffect, useRef, useState, type ComponentProps, type CSSProperties, type PointerEvent, type ReactNode, type RefObject } from 'react'
import { de } from '../design-system/ui'

export interface Scale { X: (x: number) => number; Y: (y: number) => number; x0: number; x1: number; y0: number; y1: number }
function ticks(a: number, b: number, n: number) {
  const raw = (b - a) / n, p = 10 ** Math.floor(Math.log10(raw)), m = raw / p
  const s = (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p, out: number[] = []
  for (let v = Math.ceil(a / s - 1e-9) * s; v <= b + s * 1e-6; v += s) out.push(Math.abs(v) < s * 1e-6 ? 0 : v)
  return out
}
/** Breite eines Elements in CSS-Pixeln, aktualisiert bei Drehung und Größenänderung. */
export function useWidth<T extends Element>(): [RefObject<T | null>, number] {
  const ref = useRef<T>(null), [w, setW] = useState(0)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const read = () => setW(el.getBoundingClientRect().width)
    read()
    const ro = new ResizeObserver(read)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return [ref, w]
}
/** Zeichnung, deren Schrift auch auf dem iPhone lesbar bleibt: --k gleicht die Verkleinerung aus. */
export function Svg({ style, ...p }: ComponentProps<'svg'>) {
  const [ref, w] = useWidth<SVGSVGElement>(), vw = Number(p.viewBox?.split(' ')[2]), k = w ? Math.max(1, Math.min(1.75, (vw / w) * 0.92)) : 1
  return <svg {...p} ref={ref} className="plot" style={{ ...style, '--k': k } as CSSProperties} />
}
/** Koordinatensystem; children erhält die Umrechnung von Werten in Bildpunkte. */
export function Plot({ x, y, xl, yl, h: h0 = 320, w: w0 = 640, nx: nx0 = 8, ny = 6, label, grid = true, children, xt, onMove }: {
  x: [number, number]; y: [number, number]; xl: string; yl: string; h?: number; w?: number; nx?: number; ny?: number; label: string; grid?: boolean
  children: (s: Scale) => ReactNode; xt?: (v: number) => string; onMove?: (x: number, y: number, e: PointerEvent) => void
}) {
  // Auf schmalen Flächen schrumpft das Koordinatensystem statt der Schrift.
  const [ref, px] = useWidth<SVGSVGElement>()
  const w = px ? Math.max(220, Math.min(w0, px * 1.08)) : w0, q = w / w0, h = Math.round(Math.max(150, h0 * q ** 0.6)), nx = Math.max(3, Math.round(nx0 * Math.min(1, w / 440)))
  const L = 52, R = 16, T = 26, B = 40
  const X = (v: number) => L + ((v - x[0]) / (x[1] - x[0])) * (w - L - R)
  const Y = (v: number) => h - B - ((v - y[0]) / (y[1] - y[0])) * (h - T - B)
  const move = (e: PointerEvent<SVGSVGElement>) => {
    if (!onMove || !(e.buttons || e.type === 'pointerdown')) return
    const r = e.currentTarget.getBoundingClientRect()
    const ex = ((e.clientX - r.left) / r.width) * w, py = ((e.clientY - r.top) / r.height) * h
    onMove(x[0] + ((ex - L) / (w - L - R)) * (x[1] - x[0]), y[0] + ((h - B - py) / (h - T - B)) * (y[1] - y[0]), e)
  }
  const axisY = y[0] < 0 && y[1] > 0 ? Y(0) : h - B, axisX = x[0] < 0 && x[1] > 0 ? X(0) : L
  const id = 'c' + label.replace(/\W/g, '')
  return (
    <svg ref={ref} className="plot" viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label} onPointerDown={onMove && ((e) => { e.currentTarget.setPointerCapture(e.pointerId); move(e) })} onPointerMove={onMove && move}>
      <clipPath id={id}><rect x={L} y={T} width={w - L - R} height={h - T - B} /></clipPath>
      {ticks(...x, nx).map((v) => <g key={'x' + v}>{grid && <line x1={X(v)} x2={X(v)} y1={T} y2={h - B} stroke="var(--line)" />}<text x={X(v)} y={h - B + 18} textAnchor="middle">{xt ? xt(v) : de(v, 3)}</text></g>)}
      {ticks(...y, ny).map((v) => <g key={'y' + v}>{grid && <line y1={Y(v)} y2={Y(v)} x1={L} x2={w - R} stroke="var(--line)" />}<text x={L - 8} y={Y(v) + 4} textAnchor="end">{de(v, 3)}</text></g>)}
      <line x1={L} x2={w - R} y1={axisY} y2={axisY} stroke="var(--text-3)" strokeWidth={1.4} /><line x1={axisX} x2={axisX} y1={T} y2={h - B} stroke="var(--text-3)" strokeWidth={1.4} />
      <text x={w - R} y={h - 5} textAnchor="end" className="strong">{xl}</text><text x={6} y={15} className="strong">{yl}</text>
      <g clipPath={`url(#${id})`}>{children({ X, Y, x0: x[0], x1: x[1], y0: y[0], y1: y[1] })}</g>
    </svg>
  )
}
/** Kurve einer Funktion; bricht an Definitionslücken und Polen ab. */
export function Curve({ s, f, color = 'var(--c)', n = 320, width = 2.8, dash }: { s: Scale; f: (x: number) => number; color?: string; n?: number; width?: number; dash?: string }) {
  let d = '', pen = false, last = 0
  const span = s.y1 - s.y0
  for (let i = 0; i <= n; i++) {
    const x = s.x0 + ((s.x1 - s.x0) * i) / n, y = f(x)
    if (!Number.isFinite(y) || Math.abs(y) > 50 * span + Math.abs(s.y1)) { pen = false; continue }
    if (pen && Math.abs(y - last) > span * 2) pen = false
    d += `${pen ? 'L' : 'M'}${s.X(x).toFixed(1)} ${s.Y(y).toFixed(1)}`
    pen = true; last = y
  }
  return <path d={d} fill="none" stroke={color} strokeWidth={width} strokeDasharray={dash} strokeLinejoin="round" strokeLinecap="round" />
}
/** F_G wird als F mit tiefgestelltem G gesetzt. */
const Sub = ({ s }: { s: string }) => { const [a, b] = s.split('_'); return <>{a}{b && <tspan dy="0.3em" fontSize="75%">{b}</tspan>}</> }
/** Pfeil in Bildkoordinaten mit Beschriftung. */
export function Arrow({ x1, y1, x2, y2, color, label, dx = 8, dy = -6 }: { x1: number; y1: number; x2: number; y2: number; color: string; label?: string; dx?: number; dy?: number }) {
  const l = Math.hypot(x2 - x1, y2 - y1)
  if (l < 3) return null
  const ux = (x2 - x1) / l, uy = (y2 - y1) / l, k = Math.min(11, l * 0.6), bx = x2 - ux * k, by = y2 - uy * k
  return (
    <g><line x1={x1} y1={y1} x2={bx} y2={by} stroke={color} strokeWidth={3.4} strokeLinecap="round" />
      <path d={`M${x2} ${y2}L${bx - uy * k * 0.5} ${by + ux * k * 0.5}L${bx + uy * k * 0.5} ${by - ux * k * 0.5}Z`} fill={color} />
      {label && <text x={x2 + dx} y={y2 + dy} style={{ fill: color, fontWeight: 700, fontSize: 'calc(15px * var(--k, 1))' }}><Sub s={label} /></text>}</g>
  )
}
/** Laufende Zeit in Sekunden. Startet angehalten, wenn reduzierte Bewegung eingestellt ist. */
export function useClock(auto = true) {
  const [t, setT] = useState(0)
  const [on, setOn] = useState(() => auto && !matchMedia('(prefers-reduced-motion: reduce)').matches)
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!on) return
    let id = 0, last = performance.now(), visible = true
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting })
    if (box.current) io.observe(box.current)
    const loop = (n: number) => { if (visible) setT((v) => v + Math.min((n - last) / 1000, 0.05)); last = n; id = requestAnimationFrame(loop) }
    id = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(id); io.disconnect() }
  }, [on])
  return { t, setT, on, setOn, box }
}
