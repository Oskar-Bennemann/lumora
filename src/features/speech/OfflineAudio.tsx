import { useEffect, useState } from 'react'
import { lessonsOf } from '../../content/library'
import { subjects } from '../../content/curriculum'
import { explained, readable } from './player'

const ARTEN = { erklaert: ['Erklärungen', explained, 0.008], vorlesen: ['Seiten zum Vorlesen', readable, 0.006] } as const

interface Msg { load: string; done: number; all: number; end: boolean }
/** Lädt Audio über den Service Worker, nach Fächern wählbar. */
export function OfflineAudio() {
  const [picks, setPick] = useState({ erklaert: 'media/erklaert/', vorlesen: 'media/vorlesen/' }), [st, setSt] = useState<Record<string, Msg>>({}), [err, setErr] = useState(false)
  useEffect(() => {
    const sw = navigator.serviceWorker
    if (!sw) return
    const on = (e: MessageEvent<Msg>) => { if (e.data?.load) setSt((s) => ({ ...s, [e.data.load]: e.data })) }
    sw.addEventListener('message', on)
    return () => sw.removeEventListener('message', on)
  }, [])
  const load = (p: string) => { const c = navigator.serviceWorker?.controller; setErr(!c); if (c) { setSt((s) => ({ ...s, [p]: { load: p, done: 0, all: 0, end: false } })); c.postMessage({ load: p }) } }
  const text = (p: string, idle: string) => { const m = st[p]; return !m ? idle : !m.end ? `${m.done} von ${m.all || '…'} geladen` : m.done === m.all ? 'Gespeichert' : 'Erneut versuchen' }
  const busy = Object.values(st).some((m) => !m.end), full = (p: string) => !!st[p]?.end && st[p].done === st[p].all
  return (
    <div className="stack">
      {(['erklaert', 'vorlesen'] as const).map((art) => {
        const [name, info, rate] = ARTEN[art], pick = picks[art], root = `media/${art}/`
        const mb = (ids: string[]) => Math.max(1, Math.round(ids.reduce((n, i) => n + (info(i)?.sec ?? 0), 0) * rate))
        const has = subjects.map((s) => ({ s, ids: lessonsOf(s.id).map((l) => l.id).filter((i) => info(i)) })).filter((x) => x.ids.length)
        return !!has.length && <div key={art} className="row wrap">
          <select className="field" style={{ width: 'auto', maxWidth: '100%' }} aria-label={`${name} auswählen`} value={pick} onChange={(e) => setPick((p) => ({ ...p, [art]: e.target.value }))}><option value={root}>Alle {name} ({mb(has.flatMap((x) => x.ids))} MB)</option>{has.map(({ s, ids }) => <option key={s.id} value={`${root}${s.id}-`}>{s.name} ({mb(ids)} MB)</option>)}</select>
          <button className="btn" disabled={busy || full(pick)} onClick={() => load(pick)}>{text(pick, `${name} laden`)}</button>
        </div>
      })}
      <button className="btn" style={{ justifySelf: 'start' }} disabled={busy || full('media/eng')} onClick={() => load('media/eng')}>{text('media/eng', 'Englische Hörtexte laden (7 MB)')}</button>
      {(err || Object.values(st).some((m) => m.end && m.done < m.all)) && <p className="notice bad" role="alert">Nicht alles wurde geladen. Prüfe die Internetverbindung und lass Lumora dabei geöffnet.</p>}
    </div>
  )
}
