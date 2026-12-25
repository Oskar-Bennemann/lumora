import { useEffect, useState } from 'react'
import { subject, subjects } from '../../content/curriculum'
import { lessonMeta, lessons, loadLesson } from '../../content/library'
import { slug, type Task } from '../../content/parse'
import type { LessonMeta } from '../../content/types'
import { Bar, Empty, Page, cvar } from '../../design-system/ui'
import { Icon } from '../../design-system/Icon'
import { get, list, set, useStore } from '../../storage/store'
import { BLF, daysUntil } from '../blf/dates'
import { Inline } from '../lesson/Blocks'
import { TaskCard } from '../lesson/TaskCard'
import { progress, type TaskResult } from '../progress'
import { logActivity } from './activity'
import { dueCount } from './due'
import { standalone, TEXT_LESSONS } from './select'
import { interleave, isDue, review, shuffle, type CardState, type Grade } from './schedule'

interface Card { key: string; lesson: LessonMeta; term: string; def: string }
const NEW = 10, MAX = 20, TASKS = 8
const opened = () => lessons.filter((l) => progress(l.id))

/** scope: leer = geöffnete Lektionen, sonst Fach oder Lektion. */
const pool = (scope?: string) => (scope ? lessons.filter((l) => l.subject === scope || l.id === scope) : opened())
const back = (scope?: string): [string, string] => (scope && lessonMeta(scope) ? ['lektion/' + scope, lessonMeta(scope)!.title] : ['ueben', 'Üben'])

async function loadCards(scope?: string): Promise<Card[]> {
  const all = (await Promise.all(pool(scope).map((l) => loadLesson(l.id)))).flatMap((l) => l.sections.flatMap((s) => s.blocks).flatMap((b) => (b.t === 'terms' ? b.items : [])).map((x) => ({ key: `card:${l.meta.id}/${x.term}`, lesson: l.meta, ...x })))
  const st = (c: Card) => get<CardState>(c.key)
  const due = shuffle(all.filter((c) => { const s = st(c); return s && isDue(s) })).slice(0, MAX)
  const fresh = all.filter((c) => !st(c))
  return interleave([...due, ...(scope && lessonMeta(scope) ? fresh : shuffle(fresh)).slice(0, Math.min(NEW, MAX - due.length))], (c) => (lessonMeta(scope ?? '') ? '' : c.lesson.subject))
}

function Cards({ scope }: { scope?: string }) {
  const [queue, setQueue] = useState<Card[]>(), [n, setN] = useState(0), [open, setOpen] = useState(false), [good, setGood] = useState(0), [again, setAgain] = useState<string[]>([]), [err, setErr] = useState<Error>(), [round, setRound] = useState(0)
  useEffect(() => { let on = true; setQueue(undefined); setN(0); setOpen(false); setGood(0); setAgain([]); loadCards(scope).then((q) => on && setQueue(q), setErr); return () => { on = false } }, [scope, round])
  if (err) throw err
  if (!queue) return <p className="small" role="status">Karten werden geladen …</p>
  const title = scope ? lessonMeta(scope)?.title ?? subject(scope as LessonMeta['subject'])?.name : undefined
  if (!queue.length) return <Page title="Karteikarten" back={back(scope)} sub={title}><Empty>{scope || opened().length ? 'Heute ist keine Karte fällig. Die nächsten kommen von selbst zum passenden Zeitpunkt wieder.' : 'Öffne zuerst eine Lektion. Ihre Fachbegriffe werden dann zu Karten.'}</Empty></Page>
  if (n >= queue.length) return (
    <Page title="Geschafft" back={back(scope)} sub={`${good} von ${new Set(queue.map((c) => c.key)).size} Karten auf Anhieb gewusst.`}>
      <p className="card">Was du wusstest, kommt in größerem Abstand wieder. Unsichere Karten siehst du schon in den nächsten Tagen.</p>
      <div className="row wrap"><button className="btn primary" onClick={() => setRound(round + 1)}>Weitere Karten</button><a className="btn" href="#/ueben">Zur Übersicht</a></div>
    </Page>)
  const c = queue[n]
  const grade = (g: Grade) => {
    // Wer eine Karte in dieser Runde schon einmal nicht wusste, behält den kurzen Abstand.
    if (!again.includes(c.key)) {
      const d = c.lesson.blf ? daysUntil(BLF[c.lesson.blf].date) : undefined
      set(c.key, review(get<CardState>(c.key), g, new Date(), d))
      if (g === 'gewusst') setGood(good + 1)
    }
    logActivity('cards')
    if (g === 'nochmal') { setAgain([...again, c.key]); setQueue([...queue, c]) }
    setOpen(false); setN(n + 1)
  }
  return (
    <Page title="Karteikarten" back={back(scope)} c={c.lesson.subject} sub={title}>
      <div className="stack"><span className="small num">Karte {n + 1} von {queue.length}</span><Bar value={n / queue.length} label="Fortschritt" /></div>
      <article className="task flash" aria-label="Karteikarte">
        <a className="small" href={'#/lektion/' + c.lesson.id}>{c.lesson.title}</a>
        <p className="term"><Inline s={c.term} /></p>
        {open ? <p role="status"><Inline s={c.def} /></p> : <p className="small">Erkläre den Begriff erst in eigenen Worten.</p>}
      </article>
      {open ? <div className="grades" role="group" aria-label="Wie gut wusstest du es?">
        <button className="btn" onClick={() => grade('nochmal')}>Nicht gewusst</button><button className="btn" onClick={() => grade('unsicher')}>Unsicher</button><button className="btn primary" onClick={() => grade('gewusst')}>Gewusst</button>
      </div> : <button className="btn primary" onClick={() => setOpen(true)}>Antwort zeigen</button>}
    </Page>
  )
}

interface Item { id: string; lesson: LessonMeta; task: Task }
async function loadTasks(scope?: string): Promise<Item[]> {
  const src = (scope === 'blf' ? opened().filter((l) => l.blf) : pool(scope)).filter((l) => !TEXT_LESSONS.has(l.id))
  const all = shuffle((await Promise.all(src.map((l) => loadLesson(l.id)))).flatMap((l) => l.sections.flatMap((s) => s.blocks).flatMap((b) => (b.t === 'task' && standalone(b.task) ? [{ id: `${l.meta.id}/${slug(b.task.title)}`, lesson: l.meta, task: b.task }] : []))))
  // Unsichere Aufgaben zuerst, dann neue, zuletzt bereits gelöste.
  const rank = (x: Item) => { const r = get<TaskResult>('task:' + x.id)?.result; return r === 'falsch' || r === 'teilweise' ? 0 : r ? 2 : 1 }
  return interleave(all.sort((a, b) => rank(a) - rank(b)).slice(0, TASKS), (x) => x.lesson.subject)
}
function Mix({ scope }: { scope?: string }) {
  useStore()
  const [items, setItems] = useState<Item[]>(), [n, setN] = useState(0), [round, setRound] = useState(0), [err, setErr] = useState<Error>()
  const [t0, setT0] = useState(0)
  useEffect(() => { let on = true; setItems(undefined); setN(0); setT0(Date.now()); loadTasks(scope).then((q) => on && setItems(q), setErr); return () => { on = false } }, [scope, round])
  if (err) throw err
  if (!items) return <p className="small" role="status">Aufgaben werden geladen …</p>
  const recs = new Map(list<TaskResult>('task:').filter((r) => r.updatedAt >= t0).map((r) => [r.key.slice(5), r.value.result]))
  if (!items.length) return <Page title="Gemischte Aufgaben" back={['ueben', 'Üben']}><Empty>Öffne zuerst eine Lektion{scope === 'blf' ? ' aus der BLF-Vorbereitung' : ''}. Ihre Aufgaben erscheinen dann hier.</Empty></Page>
  if (n >= items.length) return (
    <Page title="Runde beendet" back={['ueben', 'Üben']} sub={`${items.filter((x) => recs.get(x.id) === 'richtig').length} von ${items.length} Aufgaben richtig gelöst.`}>
      <div className="list">{items.map((x) => { const r = recs.get(x.id); return <a key={x.id} className="item" style={cvar(x.lesson.subject)} href={'#/lektion/' + x.lesson.id}><span className="badge"><Icon n={x.lesson.subject} /></span><span className="grow"><b>{x.task.title}</b><span className="small">{x.lesson.title}</span></span><span className={'chip ' + (r === 'richtig' ? 'good' : r ? 'warn' : '')}>{r ? { richtig: 'Richtig', teilweise: 'Teilweise', falsch: 'Falsch' }[r] : 'Offen'}</span></a> })}</div>
      <div className="row wrap"><button className="btn primary" onClick={() => setRound(round + 1)}>Neue Runde</button><a className="btn" href="#/ueben">Zur Übersicht</a></div>
    </Page>)
  const x = items[n]
  return (
    <Page title="Gemischte Aufgaben" back={['ueben', 'Üben']} c={x.lesson.subject}>
      <div className="stack"><div className="row between"><span className="small num">Aufgabe {n + 1} von {items.length}</span><a className="small" href={'#/lektion/' + x.lesson.id}>{x.lesson.title}</a></div><Bar value={n / items.length} label="Fortschritt" /></div>
      <TaskCard key={round + x.id} task={x.task} id={x.id} n={n + 1} fresh />
      <button className="btn" style={{ justifySelf: 'start' }} onClick={() => { setN(n + 1); scrollTo(0, 0) }}>{recs.get(x.id) ? (n + 1 < items.length ? 'Nächste Aufgabe' : 'Auswertung') : 'Überspringen'}</button>
    </Page>
  )
}

export default function PracticePage({ route }: { route: string[] }) {
  useStore()
  if (route[0] === 'karten') return <Cards key={route[1]} scope={route[1]} />
  if (route[0] === 'mix') return <Mix key={route[1]} scope={route[1]} />
  const due = dueCount(), any = opened().length > 0
  return (
    <Page title="Üben" sub="Kurze Runden aus dem, was du schon gelernt hast.">
      {!any && <Empty>Noch hast du keine Lektion geöffnet. Such dir unten ein Fach für Karteikarten aus, oder <a href="#/faecher">beginne mit einer Lektion</a>.</Empty>}
      {any && <div className="grid" style={{ '--min': '280px' } as React.CSSProperties}>
        <section className="card stack"><h2 className="h2">Karteikarten</h2><p className="small">{due ? `${due} ${due === 1 ? 'Karte ist' : 'Karten sind'} heute fällig.` : 'Heute ist nichts fällig. Du kannst neue Karten lernen.'} Gewusste Karten kommen in immer größeren Abständen wieder, vor der BLF öfter.</p><a className="btn primary" href="#/ueben/karten">{due ? 'Wiederholen' : 'Neue Karten lernen'}</a></section>
        <section className="card stack"><h2 className="h2">Gemischte Aufgaben</h2><p className="small">Acht Aufgaben aus deinen geöffneten Lektionen, die unsicheren zuerst. Der Wechsel zwischen Themen trainiert, den passenden Weg selbst zu erkennen.</p><div className="row wrap"><a className="btn primary" href="#/ueben/mix">Alle Fächer</a><a className="btn" href="#/ueben/mix/blf">Nur BLF</a></div></section>
      </div>}
      <a className="card row" style={{ ...cvar('mat'), color: 'var(--text)' }} href="#/blf/mathe/training"><span className="badge"><Icon n="mat" /></span><span className="grow"><b>Teil-A-Training</b><br /><span className="small">Kopfrechnen und Grundwissen für die BLF Mathematik</span></span><Icon n="right" /></a>
      <section className="stack"><h2 className="h2">Karteikarten nach Fach</h2><div className="list">{subjects.filter((s) => lessons.some((l) => l.subject === s.id)).map((s) => { const seen = list('card:').filter((r) => lessonMeta(r.key.slice(5).split('/')[0])?.subject === s.id).length; return <a key={s.id} className="item" style={cvar(s.id)} href={'#/ueben/karten/' + s.id}><span className="badge"><Icon n={s.id} /></span><span className="grow"><b>{s.name}</b><span className="small">{seen ? `${seen} Karten in Arbeit` : 'Noch nicht begonnen'}</span></span></a> })}</div></section>
    </Page>
  )
}
