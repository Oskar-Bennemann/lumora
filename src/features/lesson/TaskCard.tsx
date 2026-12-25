import { useState } from 'react'
import { spoken } from '../../content/spoken'
import { checkAnswer, parseNumber, type Task } from '../../content/parse'
import { get, set, useStore } from '../../storage/store'
import { logActivity } from '../practice/activity'
import type { TaskResult } from '../progress'
import { Blocks, Inline } from './Blocks'

const LEVEL = ['', 'Grundlagen', 'Anwenden', 'Transfer']
export function TaskCard({ task, id, n, fresh }: { task: Task; id: string; n: number; /** Übungsrunde: frühere Antwort nicht vorausfüllen. */ fresh?: boolean }) {
  useStore()
  const key = 'task:' + id
  const saved = get<TaskResult>(key)
  const a = task.answer
  const [text, setText] = useState(fresh ? '' : saved?.text ?? '')
  const [picked, setPicked] = useState<number[]>([])
  const [verdict, setVerdict] = useState<boolean | null>(null)
  const [invalid, setInvalid] = useState(false)
  const [open, setOpen] = useState(false)
  const [hint, setHint] = useState(false)
  const ctx = { lesson: id }
  const save = (r: TaskResult) => set(key, { ...get<TaskResult>(key), ...r })
  const check = () => {
    if (a.kind === 'zahl' && Number.isNaN(parseNumber(text))) return setInvalid(true)
    setInvalid(false)
    const ok = checkAnswer(a, a.kind === 'wahl' ? picked : text)
    setVerdict(ok)
    save({ result: ok ? 'richtig' : 'falsch', text, tries: (saved?.tries ?? 0) + 1 })
    logActivity('tasks')
    if (ok) setOpen(true)
  }
  const pick = (i: number) => {
    setVerdict(null)
    if (a.kind === 'wahl') setPicked(a.multi ? (picked.includes(i) ? picked.filter((x) => x !== i) : [...picked, i]) : [i])
  }
  return (
    <article className="task" aria-label={`Aufgabe ${n}: ${task.title}`}>
      <header className="row between" style={{ alignItems: 'start' }}><b>{n}. {task.title}</b><span className="row" style={{ gap: 6 }}>{saved?.result && <span className={'chip ' + (saved.result === 'richtig' ? 'good' : 'warn')}>{{ richtig: 'Gelöst', teilweise: 'Teilweise', falsch: 'Wiederholen' }[saved.result]}</span>}<span className="chip">{LEVEL[task.level]}</span></span></header>
      <Blocks blocks={task.question} ctx={ctx} />
      {a.kind === 'wahl' && <div className="stack" style={{ gap: 8 }}>{a.multi && <span className="small">Mehrere Antworten können richtig sein.</span>}
        {a.options.map((o, i) => <button key={i} className={'opt' + (open && o.correct ? ' right' : verdict !== null && picked.includes(i) && !o.correct ? ' wrong' : '')} aria-label={spoken(o.text) + (open && o.correct ? ', richtig' : verdict !== null && picked.includes(i) && !o.correct ? ', falsch' : '')} aria-pressed={picked.includes(i)} onClick={() => pick(i)}><span><Inline s={o.text} /></span></button>)}</div>}
      {(a.kind === 'zahl' || a.kind === 'text') && <form className="row wrap" onSubmit={(e) => { e.preventDefault(); check() }}>
        <input className="field" style={{ width: a.kind === 'zahl' ? 160 : 280 }} inputMode={a.kind === 'zahl' ? 'text' : undefined} autoCapitalize="off" autoComplete="off" value={text} onChange={(e) => { setText(e.target.value); setVerdict(null) }} aria-label="Deine Antwort" placeholder="Antwort" />
        {a.kind === 'zahl' && a.unit && <Inline s={a.unit} />}
      </form>}
      {a.kind === 'offen' && <textarea className="field" value={text} onChange={(e) => setText(e.target.value)} onBlur={() => text !== (saved?.text ?? '') && (text || !fresh) && save({ text })} aria-label="Deine Antwort" placeholder="Schreibe deine Lösung hier oder auf Papier." />}
      {invalid && <p className="notice bad" role="alert">Gib eine Zahl ein, zum Beispiel 3,5 oder 2·10^4.</p>}
      {verdict !== null && <p className={'notice ' + (verdict ? 'good' : 'bad')} role="status">{verdict ? 'Richtig.' : task.hint.length && !hint ? 'Noch nicht richtig. Der Hinweis hilft dir weiter.' : 'Noch nicht richtig. Prüfe deinen Ansatz oder sieh dir den Lösungsweg an.'}</p>}
      {hint && <div className="notice"><Blocks blocks={task.hint} ctx={ctx} /></div>}
      <div className="row wrap">
        {a.kind !== 'offen' && <button className="btn primary" disabled={a.kind === 'wahl' ? !picked.length : !text.trim()} onClick={check}>Prüfen</button>}
        {task.hint.length > 0 && !hint && <button className="btn" onClick={() => setHint(true)}>Hinweis</button>}
        <button className="btn" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Lösung ausblenden' : 'Lösungsweg zeigen'}</button>
      </div>
      {open && <div className="answerbox">
        <Blocks blocks={task.solution} ctx={ctx} />
        {task.mistake.length > 0 && <aside className="call fehler"><header>Typischer Fehler</header><Blocks blocks={task.mistake} ctx={ctx} /></aside>}
        {a.kind === 'offen' && <div className="stack" style={{ gap: 8 }}><span className="small">Vergleiche mit deiner Lösung. Wie gut hat es geklappt?</span><div className="seg" role="group" aria-label="Selbsteinschätzung" style={{ justifySelf: 'start' }}>{(['falsch', 'teilweise', 'richtig'] as const).map((r) => <button key={r} aria-pressed={saved?.result === r} onClick={() => { if (saved?.result !== r) logActivity('tasks'); save({ result: r, text }) }}>{{ falsch: 'Noch nicht', teilweise: 'Teilweise', richtig: 'Gut' }[r]}</button>)}</div></div>}
      </div>}
    </article>
  )
}
