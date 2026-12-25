import { useEffect, useState } from 'react'
import { spoken } from '../../content/spoken'
import { drills, TOPICS, type Drill as D } from '../../content/drills/partA'
import { checkAnswer, parseNumber } from '../../content/parse'
import { Bar, Page } from '../../design-system/ui'
import { get, set } from '../../storage/store'
import { Inline } from '../lesson/Blocks'

type Stat = Record<string, { ok: number; all: number }>
export const clock = (s: number) => `${Math.floor(Math.max(0, s) / 60)}:${String(Math.floor(Math.max(0, s) % 60)).padStart(2, '0')}`
export function Drill() {
  const [set0, setSet] = useState<D[] | null>(null), [timed, setTimed] = useState(false)
  const [i, setI] = useState(0), [text, setText] = useState(''), [pick, setPick] = useState(-1), [res, setRes] = useState<boolean[]>([]), [shown, setShown] = useState<boolean | null>(null), [bad, setBad] = useState(false)
  const [end, setEnd] = useState(0), [now, setNow] = useState(Date.now())
  const over = !!set0 && (i >= set0.length || (timed && now >= end))
  useEffect(() => { if (!timed || !set0 || over) return; const t = setInterval(() => setNow(Date.now()), 500); return () => clearInterval(t) }, [timed, set0, over])
  const start = (n: number, t: boolean, topics?: string[]) => { setSet(drills(n, Math.random, topics)); setTimed(t); setI(0); setRes([]); setText(''); setPick(-1); setShown(null); setNow(Date.now()); setEnd(Date.now() + 25 * 60e3) }
  const stat = get<Stat>('set:drill') ?? {}
  const back: [string, string] = ['blf/mathe', 'BLF Mathematik']
  if (!set0) return (
    <Page title="Teil-A-Training" back={back} c="mat" sub="Rechne ohne Taschenrechner und Formelsammlung, so wie in der Prüfung. Papier und Stift helfen.">
      <div className="card stack"><b>Wie möchtest du üben?</b><div className="row wrap"><button className="btn primary" onClick={() => start(10, false)}>10 gemischte Aufgaben</button><button className="btn" onClick={() => start(15, true)}>15 Aufgaben in 25 Minuten</button></div></div>
      <section className="stack"><h2 className="h2">Nach Thema</h2><div className="list">{Object.keys(TOPICS).map((t) => { const s = stat[t]; return <button key={t} className="item" onClick={() => start(6, false, [t])}><span className="grow"><b>{t}</b><span className="small">{s ? `${s.ok} von ${s.all} richtig` : 'Noch nicht geübt'}</span></span>{s && <span style={{ width: 90 }}><Bar value={s.ok / s.all} label={t} /></span>}</button> })}</div></section>
    </Page>)
  if (over) {
    const ok = res.filter(Boolean).length
    return <Page title={`${ok} von ${set0.length} richtig`} back={back} c="mat" sub={timed && now >= end ? 'Die 25 Minuten sind um.' : undefined}><div className="list">{set0.map((d, k) => <div key={k} className="item"><span className="grow"><Inline s={d.q} /><br /><span className="small"><Inline s={d.solution} /></span></span><span className={'chip ' + (res[k] ? 'good' : 'warn')}>{res[k] ? 'Richtig' : res[k] === undefined ? 'Offen' : 'Falsch'}</span></div>)}</div><div className="row wrap"><button className="btn primary" onClick={() => start(set0.length, timed)}>Neue Aufgaben</button><button className="btn" onClick={() => setSet(null)}>Zur Übersicht</button></div></Page>
  }
  const d = set0[i], a = d.answer
  const check = () => {
    if (a.kind === 'zahl' && Number.isNaN(parseNumber(text))) return setBad(true)
    setBad(false)
    const ok = checkAnswer(a, a.kind === 'wahl' ? [pick] : text), s = stat[d.topic] ?? { ok: 0, all: 0 }
    set('set:drill', { ...stat, [d.topic]: { ok: s.ok + (ok ? 1 : 0), all: s.all + 1 } }); setRes([...res, ok])
    if (timed) next(); else setShown(ok)
  }
  const next = () => { setI(i + 1); setText(''); setPick(-1); setShown(null) }
  return (
    <Page title="Teil-A-Training" back={back} c="mat">
      <div className="stack"><div className="row between"><span>Aufgabe {i + 1} von {set0.length}</span>{timed ? <b className="num" role="timer">{clock((end - now) / 1000)}</b> : <span className="chip">{d.topic}</span>}</div><Bar value={i / set0.length} label="Fortschritt" /></div>
      <article className="task"><p style={{ fontSize: '1.15rem' }}><Inline s={d.q} /></p>
        {a.kind === 'wahl' ? a.options.map((o, k) => <button key={k} disabled={shown !== null} className={'opt' + (shown !== null ? (o.correct ? ' right' : k === pick ? ' wrong' : '') : '')} aria-label={spoken(o.text) + (shown === null ? '' : o.correct ? ', richtig' : k === pick ? ', falsch' : '')} aria-pressed={pick === k} onClick={() => setPick(k)}><span><Inline s={o.text} /></span></button>)
          : <form className="row" onSubmit={(e) => { e.preventDefault(); if (shown === null) { if (text.trim()) check() } else next() }}><input key={i} autoFocus className="field" style={{ width: 190 }} value={text} readOnly={shown !== null} onChange={(e) => setText(e.target.value)} aria-label="Antwort" autoComplete="off" />{a.kind === 'zahl' && a.unit}</form>}
        {bad && <p className="notice bad">Gib eine Zahl ein, zum Beispiel 0,25 oder 3/8.</p>}
        {shown === null ? <button className="btn primary" style={{ justifySelf: 'start' }} disabled={a.kind === 'wahl' ? pick < 0 : !text.trim()} onClick={check}>{timed ? 'Weiter' : 'Prüfen'}</button>
          : <div className="answerbox"><p className={'notice ' + (shown ? 'good' : 'bad')} role="status">{shown ? 'Richtig.' : 'Noch nicht richtig.'}</p><p><Inline s={d.solution} /></p><button className="btn primary" style={{ justifySelf: 'start' }} onClick={next}>{i + 1 < set0.length ? 'Nächste Aufgabe' : 'Auswertung'}</button></div>}
      </article>
      <button className="btn" style={{ justifySelf: 'start' }} onClick={() => setSet(null)}>Abbrechen</button>
    </Page>
  )
}
