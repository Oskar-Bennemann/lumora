import { Icon } from '../design-system/Icon'
import { cvar } from '../design-system/ui'
import type { LessonMeta } from '../content/types'
import { progress } from './progress'

export function LessonRow({ l, sub }: { l: LessonMeta; sub?: string }) {
  const p = progress(l.id)
  return (
    <a className="item" href={'#/lektion/' + l.id} style={cvar(l.subject)}>
      <span className="badge"><Icon n={p?.state === 'fertig' ? 'check' : l.subject} /></span>
      <span className="grow"><b>{l.title}</b><span className="small">{sub ?? l.summary}</span></span>
      <span className="small num" style={{ whiteSpace: 'nowrap' }}>{p?.state === 'fertig' ? 'Fertig' : p ? 'Begonnen' : l.minutes + ' min'}</span>
    </a>
  )
}
