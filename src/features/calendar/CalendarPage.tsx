import { lessons } from '../../content/library'
import { Page, Slider, Empty, cvar } from '../../design-system/ui'
import { Icon } from '../../design-system/Icon'
import { useStore, useValue } from '../../storage/store'
import { BLF, daysUntil, inDays, long, type BlfId } from '../blf/dates'
import { progress } from '../progress'
import { makePlan } from './plan'

export const openBlf = () => lessons.filter((l) => l.blf && progress(l.id)?.state !== 'fertig')
const fmt = (d: Date) => d.toLocaleDateString('de-DE', { day: 'numeric', month: 'long' })
export default function CalendarPage() {
  useStore()
  const [per, setPer] = useValue<number>('plan:minutes', 150)
  const plan = makePlan(openBlf(), per)
  return (
    <Page title="Lernkalender" back={['ich', 'Mein Bereich']} sub="Ein Vorschlag, der sich an deinen Fortschritt anpasst. Abgeschlossene Lektionen fallen heraus, offene rücken nach.">
      <div className="card stack">
        <Slider label="Zeit für die BLF pro Woche" value={per} min={60} max={420} step={15} unit="Minuten" onChange={setPer} />
        <p className="small">Das entspricht zum Beispiel {Math.max(2, Math.round(per / 45))} Einheiten mit je etwa {Math.round(per / Math.max(2, Math.round(per / 45)))} Minuten. Schule und Hausaufgaben sind nicht eingerechnet.</p>
        {plan.overflow.length > 0 && <p className="notice">{plan.overflow.length} Lektionen passen so nicht mehr vor die Prüfung. Mit etwa {plan.needPerWeek} Minuten pro Woche würde alles hineinpassen. Alternativ lässt du aus, was du schon sicher kannst.</p>}
      </div>
      {plan.weeks.length === 0 && <Empty>Die Prüfungen haben begonnen. Der Plan ist abgeschlossen.</Empty>}
      {plan.weeks.map((w, i) => { const end = new Date(w.start); end.setDate(end.getDate() + 6); return (
        <section key={i} className="stack"><div className="row between"><h2 className="h2">{i === 0 ? 'Diese Woche' : `${fmt(w.start)} bis ${fmt(end)}`}</h2>{w.minutes > 0 && <span className="small num">{w.minutes} min</span>}</div>
          {w.review ? <div className="card stack"><b>Wiederholen statt Neues lernen</b><p className="small">Bearbeite eine Probeprüfung je Fach und sieh dir nur noch deine unsicheren Aufgaben an. Plane am Tag vor jeder Prüfung einen freien Abend ein.</p><div className="row wrap"><a className="btn" href="#/blf">Probeprüfungen</a><a className="btn" href="#/ich">Unsichere Aufgaben</a></div></div>
            : w.items.length ? <div className="list">{w.items.map(({ lesson: l, minutes }) => <a key={l.id} className="item" style={cvar(l.subject)} href={'#/lektion/' + l.id}><span className="badge"><Icon n={l.subject} /></span><span className="grow"><b>{l.title}</b><span className="small">mit Aufgaben etwa {minutes} min</span></span></a>)}</div> : <Empty>{plan.overflow.length || i === 0 ? 'Für diese Woche ist nichts mehr eingeplant.' : 'Alle Lektionen sind verteilt. Nutze die Zeit für Teil-A-Training oder eine Probeprüfung.'}</Empty>}
        </section>) })}
      <section className="stack"><h2 className="h2">Prüfungstage</h2><div className="list">{(Object.keys(BLF) as BlfId[]).map((k) => <a key={k} className="item" style={cvar(BLF[k].subject)} href={'#/blf/' + k}><span className="badge"><Icon n={BLF[k].subject} /></span><span className="grow"><b>{BLF[k].name}</b><span className="small">{long(BLF[k].date)}</span></span><span className="num">{inDays(daysUntil(BLF[k].date))}</span></a>)}</div></section>
    </Page>
  )
}
