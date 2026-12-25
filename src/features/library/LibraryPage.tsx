import { useState } from 'react'
import { lessonMeta } from '../../content/library'
import type { Block } from '../../content/parse'
import { subjects } from '../../content/curriculum'
import { Bar, Empty, Page, Seg, cvar } from '../../design-system/ui'
import { Icon } from '../../design-system/Icon'
import { list, remove, useStore } from '../../storage/store'
import { LessonRow } from '../LessonRow'
import { Blocks, Inline } from '../lesson/Blocks'
import { Heatmap } from '../practice/Heatmap'
import { recent, subjectRatio, type TaskResult } from '../progress'

type Tab = 'stand' | 'fav' | 'merk' | 'note' | 'mark' | 'hist'
let lastTab: Tab = 'stand'
const title = (id: string) => lessonMeta(id)?.title ?? id
export default function LibraryPage() {
  useStore()
  const [tab, setTab0] = useState<Tab>(lastTab)
  const setTab = (t: Tab) => { lastTab = t; setTab0(t) }
  const favs = list('fav:').map((r) => lessonMeta(r.key.slice(4))).filter((x) => !!x)
  const merks = list<{ title: string; blocks: Block[]; lesson: string }>('merk:')
  const notes = list<string>('note:')
  const marks = list<{ text: string }>('mark:')
  const hist = list<{ id: string }>('hist:').slice(0, 60)
  const redo = list<TaskResult>('task:').filter((t) => t.value.result === 'falsch' || t.value.result === 'teilweise')
  const redoLessons = [...new Set(redo.map((t) => t.key.slice(5).split('/')[0]))].map(lessonMeta).filter((x) => !!x)
  return (
    <Page title="Mein Bereich">
      <div className="grid" style={{ '--min': '190px' } as React.CSSProperties}>
        <a className="card row" href="#/ueben"><Icon n="cards" />Üben</a><a className="card row" href="#/hoeren"><Icon n="sound" />Hören</a><a className="card row" href="#/kalender"><Icon n="calendar" />Lernkalender</a><a className="card row" href="#/einstellungen"><Icon n="gear" />Einstellungen und Backup</a>
      </div>
      <Seg label="Bereich" value={tab} onChange={setTab} options={[['stand', 'Fortschritt'], ['fav', 'Favoriten'], ['merk', 'Merksätze'], ['note', 'Notizen'], ['mark', 'Markierungen'], ['hist', 'Verlauf']]} />
      {tab === 'stand' && <>
        <Heatmap />
        <div className="card stack">{subjects.map((s) => <a key={s.id} href={'#/fach/' + s.id} style={{ ...cvar(s.id), color: 'var(--text)' }} className="stack" ><span className="row between" style={{ marginBottom: -6 }}><span>{s.name}</span><span className="small num">{Math.round(subjectRatio(s.id) * 100)} %</span></span><Bar value={subjectRatio(s.id)} label={s.name} /></a>)}</div>
        <h2 className="h2">Aufgaben zum Wiederholen</h2>
        {redoLessons.length ? <div className="list">{redoLessons.map((l) => <LessonRow key={l.id} l={l} sub={`${redo.filter((t) => t.key.startsWith(`task:${l.id}/`)).length} Aufgaben noch nicht sicher`} />)}</div> : <Empty>Hier erscheinen Lektionen, in denen du eine Aufgabe noch nicht sicher gelöst hast.</Empty>}
        {redoLessons.length > 0 && <a className="btn" style={{ justifySelf: 'start' }} href="#/ueben/mix">Unsichere Aufgaben üben</a>}
      </>}
      {tab === 'fav' && (favs.length ? <div className="list">{favs.map((l) => <LessonRow key={l.id} l={l} />)}</div> : <Empty>Tippe in einer Lektion auf den Stern, um sie hier abzulegen.</Empty>)}
      {tab === 'merk' && (merks.length ? <div className="grid" style={{ '--min': '320px' } as React.CSSProperties}>{merks.map((m) => <div key={m.key} className="card stack" style={cvar(lessonMeta(m.value.lesson)?.subject)}><div className="row"><b className="grow">{m.value.title}</b><button className="iconbtn" aria-label="Merksatz entfernen" onClick={() => remove(m.key)}><Icon n="x" size={18} /></button></div><Blocks blocks={m.value.blocks} ctx={{ lesson: m.value.lesson }} /><a className="small" href={'#/lektion/' + m.value.lesson}>{title(m.value.lesson)}</a></div>)}</div> : <Empty>Speichere Merksätze und Formeln über das Lesezeichen im jeweiligen Kasten.</Empty>)}
      {tab === 'note' && (notes.length ? <div className="stack">{notes.map((n) => <a key={n.key} className="card stack" style={{ color: 'var(--text)' }} href={'#/lektion/' + n.key.slice(5)}><b>{title(n.key.slice(5))}</b><span style={{ whiteSpace: 'pre-wrap' }}>{n.value}</span></a>)}</div> : <Empty>Am Ende jeder Lektion ist Platz für eigene Notizen. Sie erscheinen dann hier.</Empty>)}
      {tab === 'mark' && (marks.length ? <div className="list">{marks.map((m) => <div key={m.key} className="item"><span className="grow"><span className="marked"><Inline s={m.value.text} /></span><br /><a className="small" href={'#/lektion/' + m.key.slice(5).split('/')[0]}>{title(m.key.slice(5).split('/')[0])}</a></span><button className="iconbtn" aria-label="Markierung entfernen" onClick={() => remove(m.key)}><Icon n="x" size={18} /></button></div>)}</div> : <Empty>Tippe in einer Lektion auf den Stift und dann auf die Absätze, die du markieren willst.</Empty>)}
      {tab === 'hist' && (hist.length ? <div className="list">{hist.map((h) => { const l = lessonMeta(h.value.id); return l && <LessonRow key={h.key} l={l} sub={new Date(h.updatedAt).toLocaleString('de-DE', { weekday: 'short', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })} /> })}</div> : <Empty>Noch keine Lektion geöffnet. <a href="#/faecher">Such dir ein Fach aus.</a></Empty>)}
      {tab === 'hist' && recent().length > 0 && <p className="small">{recent().length} verschiedene Lektionen geöffnet.</p>}
    </Page>
  )
}
