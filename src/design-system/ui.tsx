import { Fragment, useId, type CSSProperties, type ReactNode } from 'react'
import { Icon } from './Icon'
import { de } from './format'
export { de }

export const cvar = (id?: string) => ({ '--c': id ? `var(--${id})` : 'var(--accent)' }) as CSSProperties

export function Slider({ label, value, min, max, step, onChange, unit = '', digits = 2 }: {
  label: string; value: number; min: number; max: number; step: number; onChange: (v: number) => void; unit?: string; digits?: number
}) {
  return (
    <label className="slider">
      <span>{label}<output>{de(value, digits)}{unit && ' ' + unit}</output></span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(+e.target.value)} />
    </label>
  )
}
export function Toggle({ label, value, onChange }: { label: string; value: boolean; onChange: (v: boolean) => void }) {
  return <label className="toggle"><input type="checkbox" role="switch" checked={value} onChange={(e) => onChange(e.target.checked)} />{label}</label>
}
export function Seg<T extends string>({ value, options, onChange, label }: { value: T; options: [T, string][]; onChange: (v: T) => void; label: string }) {
  return (
    <div className="seg" role="group" aria-label={label}>
      {options.map(([v, t]) => <button key={v} aria-pressed={v === value} onClick={() => onChange(v)}>{t}</button>)}
    </div>
  )
}
export function Bar({ value, label }: { value: number; label: string }) {
  const p = Math.round(value * 100)
  return <div className="bar" role="progressbar" aria-label={label} aria-valuenow={p} aria-valuemin={0} aria-valuemax={100}><i style={{ width: p + '%' }} /></div>
}
export const Readout = ({ items }: { items: [string, string][] }) => (
  <div className="readout">{items.map(([k, v]) => <div key={k}>{k.split('_').map((x, i) => (i ? <Fragment key={i}><sub>{x[0]}</sub>{x.slice(1)}</Fragment> : x))}<b>{v}</b></div>)}</div>
)
export function Page({ title, sub, back, children, c }: { title: string; sub?: ReactNode; back?: [string, string]; children: ReactNode; c?: string }) {
  const id = useId()
  return (
    <div className="page" style={cvar(c)} aria-labelledby={id}>
      <header className="stack" style={{ gap: 6 }}>
        {back && <a href={'#/' + back[0]} className="row" style={{ gap: 2, minHeight: 44, marginLeft: -6, justifySelf: 'start' }}><Icon n="left" size={20} />{back[1]}</a>}
        <h1 className="title" id={id}>{title}</h1>
        {sub && <div className="sub">{sub}</div>}
      </header>
      {children}
    </div>
  )
}
export const Empty = ({ children }: { children: ReactNode }) => <p className="card small">{children}</p>
