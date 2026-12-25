import { lessonMeta, lessons } from '../../content/library'
import { subjects } from '../../content/curriculum'
import { Icon } from '../../design-system/Icon'
import { Bar, cvar } from '../../design-system/ui'
import { useStore, useValue } from '../../storage/store'
import { BLF, daysUntil, inDays, type BlfId } from '../blf/dates'
import { openBlf } from '../calendar/CalendarPage'
import { makePlan } from '../calendar/plan'
import { LessonRow } from '../LessonRow'
import { ratio, recent } from '../progress'
import { dueCount } from '../practice/due'
import { SubjectTile } from '../subject/Subjects'

export function Home() {
  useStore()
  const [per] = useValue<number>('plan:minutes', 150)
  const h = new Date().getHours(), due = dueCount()
  const rec = recent(), cur = rec.find((p) => p.state === 'begonnen'), curM = cur && lessonMeta(cur.id)
  const plan = makePlan(openBlf(), per), goals = (plan.weeks.find((w) => w.items.length)?.items ?? []).slice(0, 3).map((i) => i.lesson)
  const before = (Object.keys(BLF) as BlfId[]).some((k) => daysUntil(BLF[k].date) >= 0)
  return (
    <div className="page">
      <h1 className="title">{h < 5 || h >= 22 ? 'Gute Nacht' : h < 11 ? 'Guten Morgen' : h < 18 ? 'Guten Tag' : 'Guten Abend'}</h1>
      {before && <a className="card stack" href="#/blf" style={{ color: 'var(--text)' }}>
        <span className="row between"><b className="h2">BLF 2027</b><span className="small">{Math.round(ratio(lessons.filter((l) => l.blf)) * 100)} % vorbereitet</span></span>
        <span className="row" style={{ alignItems: 'stretch' }}>{(Object.keys(BLF) as BlfId[]).map((k) => { const n = daysUntil(BLF[k].date); return <span key={k} className="grow" style={cvar(BLF[k].subject)}><span className="num" style={{ font: '600 2.3rem/1.1 var(--serif)', color: 'var(--c)' }}>{n > 0 ? n : n === 0 ? 'heute' : '✓'}</span><br /><b>{BLF[k].name}</b><br /><span className="small">{n > 1 ? 'Tage' : n === 1 ? 'Tag' : n < 0 ? inDays(n) : ''}</span></span> })}</span>
        <Bar value={ratio(lessons.filter((l) => l.blf))} label="BLF-Vorbereitung" />
      </a>}
      {curM ? <section className="stack"><h2 className="h2">Weiterlernen</h2>
        <a className="card row" style={{ ...cvar(curM.subject), color: 'var(--text)', gap: 16 }} href={`#/lektion/${curM.id}${cur?.section ? '/' + cur.section : ''}`}><span className="badge" style={{ width: 52, height: 52 }}><Icon n={curM.subject} size={28} /></span><span className="grow"><b>{curM.title}</b><br /><span className="small">{curM.summary}</span></span><Icon n="right" /></a></section>
        : !rec.length && <section className="card stack"><h2 className="h2">Womit fängst du an?</h2><p className="sub">Öffne ein Fach, oder starte mit der BLF-Vorbereitung. Dein Fortschritt bleibt auf diesem Gerät.</p><div className="row wrap"><a className="btn primary" href="#/blf">BLF vorbereiten</a><a className="btn" href="#/faecher">Fächer ansehen</a></div></section>}
      <a className="card row" style={{ color: 'var(--text)', gap: 16 }} href="#/hoeren"><span className="badge" style={{ width: 52, height: 52, ...cvar() }}><Icon n="sound" size={28} /></span><span className="grow"><b>Hören</b><br /><span className="small">Lass dir ein Thema in etwa sechs Minuten erklären</span></span><Icon n="right" /></a>
      {rec.length > 0 && <a className="card row" style={{ color: 'var(--text)', gap: 16 }} href="#/ueben"><span className="badge" style={{ width: 52, height: 52 }}><Icon n="cards" size={28} /></span><span className="grow"><b>Üben</b><br /><span className="small">{due ? `${due} ${due === 1 ? 'Karteikarte ist' : 'Karteikarten sind'} heute fällig` : 'Karteikarten und gemischte Aufgaben aus deinen Lektionen'}</span></span><Icon n="right" /></a>}
      {goals.length > 0 && <section className="stack"><div className="row between"><h2 className="h2">Ziele für diese Woche</h2><a href="#/kalender">Lernkalender</a></div><div className="list">{goals.map((l) => <LessonRow key={l.id} l={l} />)}</div></section>}
      {rec.length > 1 && <section className="stack"><h2 className="h2">Zuletzt geöffnet</h2><div className="list">{rec.filter((p) => p.id !== cur?.id).slice(0, 3).map((p) => <LessonRow key={p.id} l={lessonMeta(p.id)!} />)}</div></section>}
      <section className="stack"><h2 className="h2">Fächer</h2><div className="grid" style={{ '--min': 'clamp(150px, 25vw, 210px)' } as React.CSSProperties}>{subjects.map((s) => <SubjectTile key={s.id} s={s} />)}</div></section>
    </div>
  )
}
