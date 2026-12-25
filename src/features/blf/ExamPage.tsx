import { useEffect, useMemo, useState } from 'react'
import { spoken } from '../../content/spoken'
import { loadExam } from '../../content/exams'
import { checkAnswer, type Section, type Task } from '../../content/parse'
import { Icon } from '../../design-system/Icon'
import { Page } from '../../design-system/ui'
import { get, remove, set, useStore } from '../../storage/store'
import { Blocks, Inline } from '../lesson/Blocks'
import { BLF, type BlfId } from './dates'
import { clock } from './Drill'

export interface ExamState { start: number; answers: Record<string, string | number[]>; partA?: number; /** Deutsch: Index des Abschnitts mit der gewählten Aufgabe */ choice?: number; finished?: number; points: Record<string, number> }
const A_LIMIT = 25 * 60e3

function Field({ task, id, s, locked, done, out }: { task: Task; id: string; s: ExamState; locked: boolean; done: boolean; out: boolean }) {
  const key = id.split('#')[0], q = id.split('#')[1], v = s.answers[q], a = task.answer
  const put = (x: string | number[]) => { const c = get<ExamState>('exam:' + key); if (c) set('exam:' + key, { ...c, answers: { ...c.answers, [q]: x } }) }
  const sel = (v as number[]) ?? [], ctx = { lesson: 'exam-' + key }
  const score = s.points[q]
  return (
    <article className="task"><header className="row between"><b>{task.title}</b><span className="chip num">{done && score !== undefined ? `${score} / ` : ''}{task.points} BE</span></header>
      <Blocks blocks={task.question} ctx={ctx} />
      {a.kind === 'wahl' && a.options.map((o, i) => <button key={i} disabled={locked} className={'opt' + (done ? (o.correct ? ' right' : sel.includes(i) ? ' wrong' : '') : '')} aria-label={spoken(o.text) + (!done ? '' : o.correct ? ', richtig' : sel.includes(i) ? ', falsch' : '')} aria-pressed={sel.includes(i)} onClick={() => put(a.multi ? (sel.includes(i) ? sel.filter((x) => x !== i) : [...sel, i]) : [i])}><span><Inline s={o.text} /></span></button>)}
      {(a.kind === 'zahl' || a.kind === 'text') && <span className="row"><input className="field" style={{ width: a.kind === 'zahl' ? 160 : '100%' }} readOnly={locked} value={(v as string) ?? ''} onChange={(e) => put(e.target.value)} aria-label="Antwort" autoComplete="off" autoCapitalize="off" />{a.kind === 'zahl' && a.unit && <Inline s={a.unit} />}</span>}
      {a.kind === 'offen' && !out && <textarea className="field" style={{ minHeight: task.points >= 15 ? 320 : 130 }} readOnly={locked} value={(v as string) ?? ''} onChange={(e) => put(e.target.value)} aria-label="Antwort" placeholder="Schreibe hier oder auf Papier." />}
      {a.kind === 'offen' && typeof v === 'string' && v.trim() && task.points >= 15 && <span className="small num">{v.trim().split(/\s+/).length} Wörter</span>}
      {done && <div className="answerbox"><Blocks blocks={task.solution} ctx={ctx} />{task.mistake.length > 0 && <aside className="call fehler"><header>Typischer Fehler</header><Blocks blocks={task.mistake} ctx={ctx} /></aside>}
        {!out && <label className="row wrap small">{a.kind === 'offen' ? 'Deine Bewertung' : 'Automatisch bewertet, bei Bedarf ändern'}<select className="field" style={{ width: 110 }} value={score ?? ''} onChange={(e) => { const c = get<ExamState>('exam:' + key)!; set('exam:' + key, { ...c, points: { ...c.points, [q]: +e.target.value } }) }}><option value="" disabled>– BE</option>{Array.from({ length: task.points + 1 }, (_, i) => <option key={i} value={i}>{i} BE</option>)}</select></label>}</div>}
    </article>
  )
}
const tasksOf = (sec: Section, si: number) => sec.blocks.flatMap((b, bi) => (b.t === 'task' ? [{ q: `${si}-${bi}`, task: b.task }] : []))

export function ExamPage({ id, blf }: { id: string; blf: BlfId }) {
  useStore()
  const exam = useMemo(() => loadExam(id), [id]), key = 'exam:' + id, s = get<ExamState>(key)
  const [now, setNow] = useState(Date.now()), [ask, setAsk] = useState<'' | 'a' | 'end' | 'reset'>('')
  const running = !!s && !s.finished
  useEffect(() => { if (!running) return; const t = setInterval(() => setNow(Date.now()), 500); return () => clearInterval(t) }, [running])
  const back: [string, string] = ['blf/' + blf, 'BLF ' + (BLF[blf]?.name ?? '')]
  const total = (exam?.meta.minutes ?? 0) * 60e3, over = running && now >= (s?.start ?? 0) + total, aOver = running && !s?.partA && now >= (s?.start ?? 0) + A_LIMIT
  const isA = (t: string) => blf === 'mathe' && t.startsWith('Teil A')
  const pick = (t: string) => blf === 'deutsch' && /^Aufgabe \d/.test(t)
  const finish = () => {
    const c = get<ExamState>(key); if (!c || !exam) return
    const points = { ...c.points }
    const written = (si: number) => Object.entries(c.answers).filter(([q]) => q.startsWith(si + '-')).reduce((n, [, v]) => n + v.length, 0)
    const choice = c.choice ?? exam.sections.map((sec, si) => (pick(sec.title) ? si : -1)).filter((i) => i >= 0).sort((x, y) => written(y) - written(x))[0]
    exam.sections.forEach((sec, si) => tasksOf(sec, si).forEach(({ q, task }) => { if (task.answer.kind !== 'offen') { const v = c.answers[q]; points[q] = v !== undefined && v.length && checkAnswer(task.answer, v) ? task.points : 0 } }))
    set(key, { ...c, points, choice, finished: Math.min(Date.now(), c.start + total), partA: c.partA ?? c.start + A_LIMIT }); setAsk(''); scrollTo(0, 0)
  }
  useEffect(() => { if (over) finish() }, [over])
  useEffect(() => { if (aOver && blf === 'mathe') { const c = get<ExamState>(key); if (c) set(key, { ...c, partA: c.start + A_LIMIT }) } }, [aOver])
  if (!exam) return <Page title="Probeprüfung nicht gefunden" back={back}><p><a href={'#/blf/' + blf}>Zurück zur Übersicht</a></p></Page>
  const picks = exam.sections.flatMap((x, i) => (pick(x.title) ? [i] : [])), chosen = s?.choice ?? picks[0]
  const all = exam.sections.flatMap((x, i) => (picks.includes(i) && i !== chosen ? [] : tasksOf(x, i))), max = all.reduce((n, t) => n + t.task.points, 0)
  if (!s) return (
    <Page title={exam.meta.title} back={back} c={exam.meta.subject} sub={exam.meta.summary}>
      <div className="card stack"><b>{exam.meta.minutes} Minuten, {max} BE</b>
        <ul style={{ margin: 0, paddingLeft: '1.25em' }}>{picks.length > 1 && <li>Du bearbeitest eine von {picks.length} Aufgaben. Nur sie wird gewertet. Wechseln kannst du bis zur Abgabe.</li>}{blf === 'mathe' && <><li>Beide Teile sind sofort sichtbar. Teil A sperrt sich spätestens nach 25 Minuten.</li><li>Hilfsmittel für Teil B nimmst du erst zur Hand, wenn Teil A abgegeben ist.</li></>}<li>Die Uhr läuft weiter, auch wenn du die App schließt.</li><li>Lösungen erscheinen nach der Abgabe. Offene Aufgaben bewertest du mit der Musterlösung selbst.</li></ul>
        <button className="btn primary" style={{ justifySelf: 'start' }} onClick={() => { setNow(Date.now()); set(key, { start: Date.now(), answers: {}, points: {} } satisfies ExamState) }}>Prüfung starten</button></div>
    </Page>)
  const done = !!s.finished, got = all.reduce((n, t) => n + (s.points[t.q] ?? 0), 0), rated = all.filter((t) => s.points[t.q] !== undefined).length
  const left = (s.start + total - now) / 1000, leftA = (s.start + A_LIMIT - now) / 1000
  return (
    <Page title={exam.meta.title} back={back} c={exam.meta.subject}>
      {done ? <div className="card stack"><b className="h2">{got} von {max} BE{rated === all.length ? ` (${Math.round((got / max) * 100)} %)` : ''}</b><p className="small">{rated < all.length ? `${all.length - rated} offene Aufgaben musst du noch mit der Musterlösung bewerten.` : 'Eine Note zeigt Lumora nicht an, weil der amtliche Bewertungsmaßstab nicht öffentlich ist.'} Arbeitszeit: {Math.round((s.finished! - s.start) / 60e3)} min.</p>
        {ask === 'reset' ? <div className="row wrap"><button className="btn danger" onClick={() => { remove(key); setAsk('') }}>Antworten löschen</button><button className="btn" onClick={() => setAsk('')}>Behalten</button></div> : <button className="btn" style={{ justifySelf: 'start' }} onClick={() => setAsk('reset')}>Noch einmal schreiben</button>}</div>
        : <div className="card row wrap between" style={{ position: 'sticky', top: 'calc(env(safe-area-inset-top) + 6px)', zIndex: 20, padding: '10px 16px' }}><span className="row num" role="timer" aria-label="Restzeit"><Icon n="clock" size={19} /><b>{clock(left)}</b>{blf === 'mathe' && !s.partA && <span className="small">Teil A noch {clock(leftA)}</span>}</span>
          {ask === 'end' ? <span className="row"><button className="btn primary" onClick={finish}>Endgültig abgeben</button><button className="btn" onClick={() => setAsk('')}>Weiter</button></span> : <button className="btn" onClick={() => setAsk('end')}>Abgeben</button>}</div>}
      <div className="prose">{exam.sections.map((sec, si) => { const A = isA(sec.title), P = picks.includes(si), out = P && s.choice !== si, locked = done || (A && !!s.partA); let run: typeof sec.blocks = []; const nodes: React.ReactNode[] = []
        const flush = (k: number) => { if (run.length) nodes.push(<Blocks key={'b' + k} blocks={run} ctx={{ lesson: 'exam-' + id }} />); run = [] }
        sec.blocks.forEach((b, bi) => { if (b.t === 'task') { flush(bi); nodes.push(<Field key={bi} task={b.task} id={`${id}#${si}-${bi}`} s={s} locked={locked} done={done} out={out} />) } else run.push(b) }); flush(999)
        return <section key={sec.id} id={sec.id}><h2>{sec.title}</h2>{A && !done && <p className={'notice ' + (s.partA ? 'good' : '')}>{s.partA ? 'Teil A ist abgegeben. Jetzt darfst du Formelsammlung und MMS benutzen.' : 'Ohne Formelsammlung und ohne MMS.'}</p>}{nodes}{P && (done ? <p className="small">{out ? 'Nicht gewählt, zählt nicht mit.' : 'Diese Aufgabe hast du bearbeitet.'}</p> : <button className={'btn' + (s.choice === undefined ? ' primary' : '')} style={{ justifySelf: 'start' }} aria-pressed={!out} onClick={() => set(key, { ...s, choice: si })}>{out ? (s.choice === undefined ? 'Diese Aufgabe wählen' : 'Zu dieser Aufgabe wechseln') : 'Diese Aufgabe ist gewählt'}</button>)}{A && !s.partA && !done && (ask === 'a' ? <div className="row wrap"><button className="btn primary" onClick={() => { set(key, { ...s, partA: Date.now() }); setAsk('') }}>Teil A endgültig abgeben</button><button className="btn" onClick={() => setAsk('')}>Weiter bearbeiten</button></div> : <button className="btn" style={{ justifySelf: 'start' }} onClick={() => setAsk('a')}>Teil A abgeben</button>)}</section> })}</div>
      {!done && <button className="btn primary" style={{ justifySelf: 'start' }} onClick={() => { setAsk('end'); scrollTo(0, 0) }}>Zur Abgabe</button>}
    </Page>
  )
}
