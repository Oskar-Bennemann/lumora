import type { RefObject } from 'react'
import { Icon } from '../../design-system/Icon'
import { get, useStore } from '../../storage/store'
import { canSpeak, explain, explained, readAloud, toggle, useSpeech } from './player'
import { clock } from './PlayerBar'

export function ListenCard({ id, root }: { id: string; root: RefObject<HTMLDivElement | null> }) {
  useStore()
  const s = useSpeech(), e = explained(id), here = s?.lesson === id ? s : null, from = get<number>('hoer:' + id)
  if (!e && !canSpeak()) return null
  return (
    <section className="listen no-print" aria-label="Anhören">
      {e && <button className="btn primary" onClick={() => (here?.mode === 'erklaert' ? toggle() : explain(id))}><Icon n={here?.mode === 'erklaert' && here.playing ? 'pause' : 'sound'} size={20} />{here?.mode === 'erklaert' && here.playing ? 'Pause' : from ? `Weiterhören ab ${clock(from)}` : `Erklär’s mir, ${Math.round(e.sec / 60)} min`}</button>}
      {canSpeak() && <button className="btn" onClick={() => (here?.mode === 'vorlesen' ? toggle() : readAloud(id, root.current!))}><Icon n={here?.mode === 'vorlesen' && here.playing ? 'pause' : 'book'} size={20} />{here?.mode === 'vorlesen' && here.playing ? 'Pause' : 'Seite vorlesen'}</button>}
      {here?.mode === 'vorlesen' && <span className="small">Tippe auf einen Absatz, um dort weiterzulesen.</span>}
    </section>
  )
}
