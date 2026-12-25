import { useEffect, useMemo, useRef, useState } from 'react'
import { lessonsOf, loadLesson } from '../../content/library'
import { SOURCES } from '../../content/sources'
import { subject } from '../../content/curriculum'
import type { Lesson } from '../../content/parse'
import { Icon } from '../../design-system/Icon'
import { Page, cvar } from '../../design-system/ui'
import { get, remove, set, useStore } from '../../storage/store'
import { openLesson, progress, setDone, setSection } from '../progress'
import { LessonRow } from '../LessonRow'
import { ListenCard } from '../speech/ListenCard'
import { readAloud, stop, useSpeech } from '../speech/player'
import { Blocks } from './Blocks'

function Note({ id }: { id: string }) {
  const key = 'note:' + id
  const [text, setText] = useState(get<string>(key) ?? '')
  const t = useRef<number>(0)
  const pending = useRef<string | null>(null)
  const flush = () => { if (pending.current !== null) { if (pending.current.trim()) set(key, pending.current); else remove(key); pending.current = null } }
  useEffect(() => () => { clearTimeout(t.current); flush() }, [])
  return (
    <div className="card stack no-print"><label htmlFor="note" style={{ fontWeight: 650 }}>Meine Notizen</label>
      <textarea id="note" className="field" value={text} placeholder="Was willst du dir zu dieser Lektion merken?" onBlur={flush}
        onChange={(e) => { setText(e.target.value); pending.current = e.target.value; clearTimeout(t.current); t.current = window.setTimeout(flush, 600) }} />
      <span className="small">Wird automatisch auf diesem Gerät gespeichert.</span></div>
  )
}
export default function LessonPage({ id, target }: { id: string; target?: string }) {
  useStore()
  const [lesson, setLesson] = useState<Lesson>()
  const [err, setErr] = useState<Error>()
  const [active, setActive] = useState('')
  const [marking, setMarking] = useState(false)
  const text = useRef<HTMLDivElement>(null)
  const sp = useSpeech(), reading = sp?.mode === 'vorlesen' && sp.lesson === id, readingRef = useRef(false)
  useEffect(() => { readingRef.current = reading }, [reading])
  useEffect(() => () => { if (readingRef.current) stop() }, [])
  useEffect(() => { loadLesson(id).then((l) => { setLesson(l); openLesson(id) }, setErr) }, [id])
  useEffect(() => {
    if (!lesson) return
    if (target) document.getElementById(target)?.scrollIntoView()
    const els = lesson.sections.map((s) => document.getElementById(s.id)).filter((e) => !!e)
    let raf = 0
    const on = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const cur = els.filter((e) => e.getBoundingClientRect().top < innerHeight * 0.35).at(-1) ?? els[0]
        if (cur) { setActive(cur.id); setSection(id, cur.id) }
      })
    }
    addEventListener('scroll', on, { passive: true })
    on()
    return () => { cancelAnimationFrame(raf); removeEventListener('scroll', on) }
  }, [lesson, target])
  const tasks = useMemo(() => new Map((lesson?.sections ?? []).flatMap((s) => s.blocks).flatMap((b) => (b.t === 'task' ? [b.task] : [])).map((t, i) => [t, i + 1])), [lesson])
  if (err) throw err
  if (!lesson) return <p className="small" role="status">Lektion wird geladen …</p>
  const m = lesson.meta
  const fav = get('fav:' + id) !== undefined
  const done = progress(id)?.state === 'fertig'
  const next = lessonsOf(m.subject).find((l) => l.order > m.order)
  return (
    <Page title={m.title} c={m.subject} back={['fach/' + m.subject, subject(m.subject)?.name ?? 'Fach']} sub={m.summary}>
      <div className="row wrap between no-print" style={{ marginTop: -10 }}>
        <div className="row wrap" style={{ gap: 6 }}><span className="chip"><Icon n="clock" size={14} />{m.minutes} min</span>{m.blf && <a href={'#/blf/' + m.blf} className="chip c">BLF {({ deutsch: 'Deutsch', englisch: 'Englisch', mathe: 'Mathematik' })[m.blf]}</a>}{done && <span className="chip good">Abgeschlossen</span>}</div>
        <div className="row" style={{ gap: 4 }}>
          <button className="iconbtn" aria-pressed={marking} aria-label="Absätze markieren" onClick={() => setMarking(!marking)}><Icon n="pen" /></button>
          <button className="iconbtn" aria-pressed={fav} aria-label="Favorit" onClick={() => (fav ? remove('fav:' + id) : set('fav:' + id, true))}><Icon n="star" fill={fav} /></button>
        </div>
      </div>
      <ListenCard id={id} root={text} />
      {marking && <p className="notice row between">Tippe auf einen Absatz, um ihn zu markieren.<button className="btn" onClick={() => setMarking(false)}>Fertig</button></p>}
      <details className="fold toc-small no-print"><summary>Abschnitte</summary><nav aria-label="Abschnitte">{lesson.sections.map((s) => <a key={s.id} href={`#/lektion/${id}/${s.id}`} onClick={(e) => { e.preventDefault(); e.currentTarget.closest('details')!.open = false; document.getElementById(s.id)?.scrollIntoView() }}>{s.title}</a>)}</nav></details>
      <div className="lesson">
        <div ref={text} className={'prose' + (marking ? ' marking' : '') + (reading ? ' reading' : '')} onClick={(e) => {
          const t = e.target as HTMLElement, el = t.closest<HTMLElement>('h2,h3,p,li,.terms > div,tbody tr,blockquote,.math,.src-text')
          if (reading && !marking && el && !t.closest('a,button,summary,input,select,textarea,.task,.vis,#quellen')) void readAloud(id, text.current!, el)
        }}>
          {lesson.sections.map((s) => <section key={s.id} id={s.id} data-lesen><h2>{s.title}</h2><Blocks blocks={s.blocks} ctx={{ lesson: id, marking, tasks }} /></section>)}
          <section id="quellen"><h2>Lehrplanbezug und Quellen</h2>
            <p>{m.lehrplan}</p>
            <p className="small">{m.checked ? `Ein zweiter KI-gestützter Durchgang hat den Text am ${m.checked} fachlich geprüft.` : 'Dieser Text wurde noch nicht vollständig gegengelesen.'} Lehrkräfte haben ihn nicht geprüft.</p>
            <ul>{m.sources.map((q) => <li key={q}>{SOURCES[q] ? <><a href={SOURCES[q].url} target="_blank" rel="noreferrer">{SOURCES[q].title}</a>, {SOURCES[q].org}</> : q}</li>)}</ul>
            <p className="small">Erklärungen, Beispiele und Aufgaben sind eigenständig formuliert. Die Quellen dienen zum Nachprüfen und Vertiefen.</p>
          </section>
          <Note id={id} />
          <div className="row wrap no-print"><button className={'btn' + (done ? '' : ' primary')} onClick={() => setDone(id, !done)}><Icon n={done ? 'reset' : 'check'} size={19} />{done ? 'Wieder als offen markieren' : 'Lektion abschließen'}</button>{lesson.sections.some((s) => s.blocks.some((b) => b.t === 'terms')) && <a className="btn" href={'#/ueben/karten/' + id}><Icon n="cards" size={19} />Begriffe als Karteikarten</a>}</div>
          {next && <div className="stack no-print"><h3>Als Nächstes</h3><div className="list"><LessonRow l={next} /></div></div>}
        </div>
        <nav className="toc no-print" aria-label="Abschnitte">{[...lesson.sections, { id: 'quellen', title: 'Quellen' }].map((s) => <a key={s.id} href={`#/lektion/${id}/${s.id}`} style={cvar(m.subject)} aria-current={active === s.id ? 'true' : undefined} onClick={(e) => { e.preventDefault(); document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth' }) }}>{s.title}</a>)}</nav>
      </div>
    </Page>
  )
}
