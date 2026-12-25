import { exams } from '../../content/exams'
import { lessons } from '../../content/library'
import { SOURCES } from '../../content/sources'
import { Icon } from '../../design-system/Icon'
import { Bar, Empty, Page, cvar } from '../../design-system/ui'
import { get, useStore } from '../../storage/store'
import { LessonRow } from '../LessonRow'
import { ratio } from '../progress'
import { BLF, daysUntil, inDays, long, type BlfId } from './dates'
import { Drill } from './Drill'
import { ExamPage, type ExamState } from './ExamPage'

const FACTS: Record<BlfId, string[]> = {
  deutsch: ['135 Minuten insgesamt, einschließlich Auswahl und Einlesen.', 'Eine von zwei Aufgaben wird bearbeitet. Aufgabenarten können die Interpretation eines literarischen Textes und die Erörterung eines pragmatischen Textes sein.', 'Hilfsmittel: Wörterbuch der deutschen Rechtschreibung.', 'Die Note ergibt sich aus der Gesamtwürdigung der Leistung.'],
  englisch: ['Drei Bereiche: Hörverstehen, Leseverstehen und schriftliche Textproduktion.', 'Das Schreiben nimmt mindestens die Hälfte der Arbeitszeit ein und zählt mindestens zur Hälfte.', 'Hilfsmittel: zweisprachiges und einsprachiges Wörterbuch, dazu das Wörterbuch der deutschen Rechtschreibung.', 'Eine Gesamtdauer nennt die Vorschrift für Englisch nicht. Frag deine Lehrkraft.'],
  mathe: ['90 Minuten für Teil A und Teil B. Beide Aufgabenteile liegen von Anfang an vor.', 'Teil A gibst du innerhalb der ersten 25 Minuten ab. Erst danach bekommst du die Hilfsmittel für Teil B.', 'Teil A: nur Zeichengeräte und Wörterbuch. Keine Formelsammlung, kein digitales Mathematiksystem.', 'Teil B: zusätzlich Tabellen- und Formelsammlung sowie MMS ohne Netzwerkzugriff.', 'Nicht geprüft werden aus Klasse 10: Diskrete Zufallsgrößen (LB 2), Funktionale Zusammenhänge (LB 4) und Zinsrechnung (LB 5). Alles andere bis einschließlich Klasse 10 kann vorkommen.'],
}
const IDS = Object.keys(BLF) as BlfId[]
export default function BlfPage({ route }: { route: string[] }) {
  useStore()
  const [id, sub, ex] = route as [BlfId | undefined, string | undefined, string | undefined]
  if (id === 'mathe' && sub === 'training') return <Drill />
  if (id && sub === 'pruefung' && ex) return <ExamPage key={ex} id={ex} blf={id} />
  if (id && BLF[id]) {
    const b = BLF[id], ls = lessons.filter((l) => l.blf === id).sort((x, y) => x.order - y.order), xs = exams.filter((e) => e.blf === id)
    return (
      <Page title={`BLF ${b.name}`} back={['blf', 'BLF 2027']} c={b.subject} sub={`${long(b.date)}, ${inDays(daysUntil(b.date))}`}>
        <section className="card stack"><h2 className="h2">So läuft die Prüfung ab</h2><ul style={{ margin: 0, paddingLeft: '1.25em', display: 'grid', gap: 7 }}>{FACTS[id].map((f) => <li key={f}>{f}</li>)}</ul><a className="small" href={SOURCES['vwv-blf'].url} target="_blank" rel="noreferrer">Quelle: VwV BEL 2026/2027</a></section>
        {id === 'mathe' && <a className="card row" href="#/blf/mathe/training" style={{ color: 'var(--text)' }}><span className="badge"><Icon n="clock" /></span><span className="grow"><b>Teil-A-Training</b><br /><span className="small">Immer neue Aufgaben ohne Hilfsmittel, mit Lösungsweg</span></span><Icon n="right" /></a>}
        <section className="stack"><div className="row between"><h2 className="h2">Lektionen</h2><span className="small num">{Math.round(ratio(ls) * 100)} %</span></div><Bar value={ratio(ls)} label="Fortschritt" />{ls.length ? <div className="list">{ls.map((l) => <LessonRow key={l.id} l={l} />)}</div> : <Empty>Hier gibt es noch keine Lektionen.</Empty>}</section>
        <section className="stack"><h2 className="h2">Probeprüfungen</h2>{xs.length ? <div className="list">{xs.map((e) => { const s = get<ExamState>('exam:' + e.id); return <a key={e.id} className="item" href={`#/blf/${id}/pruefung/${e.id}`}><span className="badge"><Icon n="pen" /></span><span className="grow"><b>{e.title}</b><span className="small">{e.summary}</span></span><span className="small">{s?.finished ? 'Abgegeben' : s ? 'Läuft' : e.minutes + ' min'}</span></a> })}</div> : <Empty>Hier gibt es noch keine Probeprüfung.</Empty>}<p className="small">Die Aufgaben sind selbst entwickelt. Die Originalaufgaben früherer Jahre stehen in einem <a href="https://www.schule.sachsen.de/119.htm" target="_blank" rel="noreferrer">geschützten Bereich</a>. Das Passwort hat deine Schule.</p></section>
      </Page>
    )
  }
  return (
    <Page title="BLF 2027" sub="Die Besondere Leistungsfeststellung zählt doppelt wie eine Klassenarbeit und beeinflusst die Versetzung in Klasse 11.">
      <div className="grid" style={{ '--min': '260px' } as React.CSSProperties}>{IDS.map((k) => { const b = BLF[k], ls = lessons.filter((l) => l.blf === k), n = daysUntil(b.date); return (
        <a key={k} className="card stack" style={{ ...cvar(b.subject), color: 'var(--text)' }} href={'#/blf/' + k}><span className="row"><span className="badge"><Icon n={b.subject} /></span><b className="h2 grow">{b.name}</b><Icon n="right" size={18} /></span><span style={{ font: '600 2rem/1.1 var(--serif)', color: 'var(--c)' }}>{inDays(n)}</span><span className="small">{long(b.date)}<br />Nachtermin: {long(b.retake)}</span><Bar value={ratio(ls)} label={`Fortschritt ${b.name}`} /><span className="small">{ls.length} Lektionen, {exams.filter((e) => e.blf === k).length} Probeprüfungen</span></a>) })}</div>
      <a className="card row" href="#/kalender" style={{ color: 'var(--text)' }}><Icon n="calendar" /><span className="grow"><b>Lernkalender</b><br /><span className="small">Verteilt die Lektionen auf die Wochen bis zur Prüfung</span></span><Icon n="right" size={18} /></a>
      <p className="small">Quellen: <a href={SOURCES['vwv-blf'].url} target="_blank" rel="noreferrer">VwV BEL 2026/2027</a> und <a href={SOURCES['blf-termine'].url} target="_blank" rel="noreferrer">amtliche Terminübersicht</a>. Stand: 24. Dezember 2026.</p>
    </Page>
  )
}
