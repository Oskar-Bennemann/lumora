import { useEffect, useState } from 'react'
import { lessonMeta, lessons, lessonsOf } from '../../content/library'
import { subject, subjects } from '../../content/curriculum'
import { parseErklaert, shown, type Part } from '../../content/erklaertText'
import { Icon } from '../../design-system/Icon'
import { Page, Seg, cvar } from '../../design-system/ui'
import { get, useStore, useValue } from '../../storage/store'
import type { LessonMeta } from '../../content/types'
import { explain, explained, toggle, useSpeech } from './player'
import { clock } from './PlayerBar'

const raw = import.meta.glob<string>('../../content/erklaert/*.txt', { query: '?raw', import: 'default' })

function Row({ m }: { m: LessonMeta }) {
  const s = useSpeech(), here = s?.mode === 'erklaert' && s.lesson === m.id, from = get<number>('hoer:' + m.id), sec = explained(m.id).sec
  return (
    <div className="item" style={cvar(m.subject)}>
      <button className="play" aria-label={`${m.title} ${here && s.playing ? 'anhalten' : 'abspielen'}`} onClick={() => (here ? toggle() : explain(m.id))}><Icon n={here && s.playing ? 'pause' : 'play'} fill={!(here && s.playing)} size={20} /></button>
      <a className="grow" href={'#/hoeren/' + m.id} style={{ color: 'var(--text)' }}><b>{m.title}</b><span className="small">{from ? `noch ${Math.max(1, Math.round((sec - from) / 60))} min` : `${Math.round(sec / 60)} min`}{get('gehoert:' + m.id) ? ', schon gehört' : ''}</span></a>
      <Icon n="right" size={18} />
    </div>
  )
}
function Overview() {
  const [f, setF] = useValue<'alle' | 'blf' | 'neu'>('set:hoeren', 'alle')
  const show = (m: LessonMeta) => !!explained(m.id) && (f === 'alle' || (f === 'blf' ? !!m.blf : !get('gehoert:' + m.id)))
  return (
    <Page title="Hören" sub="Jedes Thema frei erklärt, wie von einer Nachhilfe. Gut für unterwegs oder als Einstieg vor dem Lesen.">
      <Seg label="Auswahl" value={f} onChange={setF} options={[['alle', 'Alle'], ['blf', 'BLF'], ['neu', 'Noch nicht gehört']]} />
      {subjects.map((s) => { const ls = lessonsOf(s.id).filter(show); return !!ls.length && <section key={s.id} className="stack"><h2 className="h2">{s.name}</h2><div className="list">{ls.map((m) => <Row key={m.id} m={m} />)}</div></section> })}
      {!lessons.some(show) && <p className="card small">Du hast alles in dieser Auswahl gehört.</p>}
    </Page>
  )
}
function Transcript({ m }: { m: LessonMeta }) {
  const s = useSpeech(), here = s?.mode === 'erklaert' && s.lesson === m.id ? s : null, e = explained(m.id), [parts, setParts] = useState<Part[]>(), [err, setErr] = useState<Error>()
  useEffect(() => { raw[`../../content/erklaert/${m.id}.txt`]().then((t) => setParts(parseErklaert(t)), setErr) }, [m.id])
  const at = here?.at
  useEffect(() => {
    const el = at === undefined ? null : document.getElementById('para-' + at)
    if (!el) return
    const r = el.getBoundingClientRect()
    if (r.top < 60 || r.bottom > innerHeight * 0.75) scrollBy({ top: r.top - innerHeight * 0.25, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }, [at])
  if (err) throw err
  let n = -1
  return (
    <Page title={m.title} c={m.subject} back={['hoeren', 'Hören']} sub={`Erklärung in ${subject(m.subject)?.name}, ${clock(e.sec)} Minuten`}>
      <div className="listen"><button className="btn primary" onClick={() => (here ? toggle() : explain(m.id))}><Icon n={here?.playing ? 'pause' : 'sound'} size={20} />{here?.playing ? 'Pause' : 'Abspielen'}</button><a className="btn" href={'#/lektion/' + m.id}><Icon n="book" size={20} />Zur Lektion</a></div>
      {parts && <div className="transcript">
        {parts.map((p, i) => <section key={i} className="stack"><h2 className="h2">{shown(p.title)}</h2>{p.paras.map((t) => { const k = ++n; return <button key={k} id={'para-' + k} data-spoken={at === k ? '' : undefined} aria-current={at === k ? 'true' : undefined} onClick={() => explain(m.id, e.at[k])}>{shown(t)}</button> })}</section>)}
        <p className="small">Tippe auf einen Absatz, um dort weiterzuhören. Text KI-gestützt aus der Lektion geschrieben, gesprochen von einer Computerstimme.</p>
      </div>}
    </Page>
  )
}
export default function HoerenPage({ id }: { id?: string }) {
  useStore()
  const m = id ? lessonMeta(id) : undefined
  return m && explained(m.id) ? <Transcript key={m.id} m={m} /> : <Overview />
}
