import { Page } from '../../design-system/ui'
import { SOURCES } from '../../content/sources'
export default function SourcesPage() {
  const kinds = [...new Set(Object.values(SOURCES).map((s) => s.kind))]
  return (
    <Page title="Quellenverzeichnis" back={['einstellungen', 'Einstellungen']}>
      {kinds.map((k) => <section key={k} className="stack"><h2 className="h2">{k}</h2><div className="list">{Object.entries(SOURCES).filter(([, s]) => s.kind === k).map(([id, s]) => <a key={id} className="item" href={s.url} target="_blank" rel="noreferrer"><span className="grow"><b>{s.title}</b><span className="small">{s.org}{s.note && '. ' + s.note}</span></span></a>)}</div></section>)}
    </Page>
  )
}
