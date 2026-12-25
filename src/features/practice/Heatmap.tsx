import { activity } from './activity'

/** Kalenderübersicht der letzten zwölf Wochen, montags beginnend. */
export function Heatmap() {
  const today = new Date(), wd = (today.getDay() + 6) % 7, days = activity(77 + wd + 1, today), week = days.slice(-7)
  const sum = (f: 'tasks' | 'cards') => week.reduce((a, d) => a + d[f], 0), active = days.filter((d) => d.tasks + d.cards > 0).length
  const lvl = (n: number) => (n === 0 ? 0 : n < 5 ? 1 : n < 15 ? 2 : n < 30 ? 3 : 4)
  const text = `Letzte 7 Tage: ${sum('tasks')} Aufgaben und ${sum('cards')} Karteikarten. In den letzten zwölf Wochen hast du an ${active} ${active === 1 ? 'Tag' : 'Tagen'} geübt.`
  return (
    <div className="card stack">
      <div className="heat" role="img" aria-label={text}>{days.map((d, i) => <i key={i} data-l={lvl(d.tasks + d.cards)} />)}</div>
      <p className="small">{text}</p>
    </div>
  )
}
