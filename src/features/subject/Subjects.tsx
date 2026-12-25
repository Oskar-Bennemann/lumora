import { Bar, Empty, Page, cvar } from '../../design-system/ui'
import { Icon } from '../../design-system/Icon'
import { subject, subjects } from '../../content/curriculum'
import { lessonMeta, lessonsOf } from '../../content/library'
import { SOURCES } from '../../content/sources'
import { subjectRatio } from '../progress'
import { LessonRow } from '../LessonRow'
import type { Subject } from '../../content/types'
import { useStore } from '../../storage/store'

export function SubjectTile({ s }: { s: Subject }) {
  const n = lessonsOf(s.id).length
  return (
    <a className="card stack tile" href={'#/fach/' + s.id} style={{ ...cvar(s.id), color: 'var(--text)' }}>
      <span className="row"><span className="badge"><Icon n={s.id} /></span><b className="grow">{s.name}</b></span>
      <span className="small">{n ? `${n} ${n === 1 ? 'Lektion' : 'Lektionen'}` : 'Nur Lehrplanübersicht'}</span>
      <Bar value={subjectRatio(s.id)} label={`Fortschritt ${s.name}`} />
    </a>
  )
}
export function Subjects() {
  useStore()
  const groups = [...new Set(subjects.map((s) => s.group))]
  return (
    <Page title="Fächer">
      {groups.map((g) => (
        <section key={g} className="stack"><h2 className="h2">{g}</h2>
          <div className="grid" style={{ '--min': 'clamp(150px, 25vw, 210px)' } as React.CSSProperties}>{subjects.filter((s) => s.group === g).map((s) => <SubjectTile key={s.id} s={s} />)}</div>
        </section>
      ))}
      <a className="card row" href="#/modelle" style={{ color: 'var(--text)' }}><span className="badge" style={cvar()}><Icon n="expand" /></span><span className="grow"><b>Alle Modelle und Simulationen</b><br /><span className="small">Direkt ausprobieren, ohne Lektion</span></span><Icon n="right" /></a>
    </Page>
  )
}
const BIND = { pflicht: 'Pflicht', wahl: 'Wahlbereich', grundlage: 'Grundlagen' } as const

export function SubjectPage({ id }: { id: string }) {
  useStore()
  const s = subject(id)
  if (!s) return <Page title="Fach nicht gefunden" back={['faecher', 'Fächer']}><Empty>Dieses Fach gibt es nicht.</Empty></Page>
  const mine = lessonsOf(s.id)
  const placed = new Set(s.areas.flatMap((a) => a.topics.flatMap((t) => t.lessons ?? [])))
  const rest = mine.filter((l) => !placed.has(l.id))
  const src = SOURCES[s.source]
  return (
    <Page title={s.name} sub={s.tagline} back={['faecher', 'Fächer']} c={s.id}>
      <div className="card stack">
        <div className="row between"><span>{mine.length} {mine.length === 1 ? 'ausgearbeitete Lektion' : 'ausgearbeitete Lektionen'}</span><b className="num">{Math.round(subjectRatio(s.id) * 100)} %</b></div>
        <Bar value={subjectRatio(s.id)} label="Fortschritt" />
      </div>
      {s.areas.map((a) => {
        const ls = [...new Set(a.topics.flatMap((t) => t.lessons ?? []))].map(lessonMeta).filter((x) => !!x)
        const open = a.topics.filter((t) => !t.lessons?.some(lessonMeta))
        return (
          <section key={a.id} className="stack">
            <div className="row wrap between">
              <h2 className="h2">{a.title}</h2>
              <span className="row wrap" style={{ gap: 6 }}><span className={'chip' + (a.binding === 'pflicht' ? ' c' : '')}>{BIND[a.binding]}</span>{a.hours && <span className="chip num">{a.hours} Ustd.</span>}</span>
            </div>
            {a.note && <p className="small">{a.note}</p>}
            {ls.length > 0 && <div className="list">{ls.map((l) => <LessonRow key={l.id} l={l} />)}</div>}
            <details className="fold"><summary>{open.length ? `Lehrplaninhalte, ${open.length} von ${a.topics.length} noch ohne Lektion` : 'Lehrplaninhalte'}</summary>
              <div className="stack">
                {a.topics.map((t) => (
                  <div key={t.id}>
                    <div className="row between" style={{ alignItems: 'start' }}><b>{t.title}</b>{t.lessons?.some(lessonMeta) ? <span className="chip good">Lektion</span> : <span className="chip">Noch offen</span>}</div>
                    <ul className="small" style={{ margin: '4px 0 0', paddingLeft: '1.2em' }}>{t.points.map((p) => <li key={p}>{p}</li>)}</ul>
                  </div>
                ))}
              </div>
            </details>
          </section>
        )
      })}
      {rest.length > 0 && <section className="stack"><h2 className="h2">Weitere Lektionen</h2><div className="list">{rest.map((l) => <LessonRow key={l.id} l={l} />)}</div></section>}
      {src && <p className="small">Lehrplanstruktur nach: <a href={src.url} target="_blank" rel="noreferrer">{src.title}</a></p>}
    </Page>
  )
}
