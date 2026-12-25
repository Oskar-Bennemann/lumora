import { useDeferredValue, useEffect, useState } from 'react'
import { search, type Hit } from '../../content/library'
import { subject } from '../../content/curriculum'
import { Icon } from '../../design-system/Icon'
import { Empty, Page, cvar } from '../../design-system/ui'

let lastQuery = ''
export default function SearchPage() {
  const [q, setQ] = useState(lastQuery)
  const dq = useDeferredValue(q)
  const [res, setRes] = useState<{ q: string; hits: Hit[] }>({ q: '', hits: [] })
  useEffect(() => {
    lastQuery = dq
    let live = true
    search(dq).then((hits) => { if (live) setRes({ q: dq, hits }) })
    return () => { live = false }
  }, [dq])
  return (
    <Page title="Suche">
      <input className="field" type="search" autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Begriff, Formel oder Thema" aria-label="Suche" />
      {res.hits.length > 0 ? <div className="list">{res.hits.map((h) => (
        <a key={h.lesson.id} className="item" style={cvar(h.lesson.subject)} href={`#/lektion/${h.lesson.id}/${h.sectionId}`}><span className="badge"><Icon n={h.lesson.subject} /></span><span className="grow"><b>{h.lesson.title}</b><span className="small">{subject(h.lesson.subject)?.name}, {h.section}: {h.snippet}</span></span></a>
      ))}</div> : res.q.trim().length > 1 ? <Empty>Kein Treffer für „{res.q}“. Versuche ein kürzeres Wort oder den Fachbegriff.</Empty> : <p className="small">Die Suche findet Titel, Fachbegriffe und Text in allen Lektionen, auch offline.</p>}
    </Page>
  )
}
