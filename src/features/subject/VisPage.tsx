import { Page, cvar } from '../../design-system/ui'
import { Icon } from '../../design-system/Icon'
import { VISUALS, Visual } from '../../visualizations'
import { subject } from '../../content/curriculum'

export default function VisPage({ id }: { id?: string }) {
  if (id && VISUALS[id]) return <Page title={VISUALS[id].title} back={['modelle', 'Modelle']} c={VISUALS[id].subject}><Visual id={id} bare /></Page>
  const groups = [...new Set(Object.values(VISUALS).map((v) => v.subject))]
  return (
    <Page title="Modelle und Simulationen" sub="Jedes Modell rechnet mit den Formeln aus der zugehörigen Lektion.">
      {groups.map((g) => (
        <section key={g} className="stack" style={cvar(g)}>
          <h2 className="h2">{subject(g)?.name}</h2>
          <div className="list">{Object.entries(VISUALS).filter(([, v]) => v.subject === g).map(([k, v]) => (
            <a key={k} className="item" href={'#/modelle/' + k}><span className="badge"><Icon n={g} /></span><span className="grow"><b>{v.title}</b><span className="small">{v.hint}</span></span><Icon n="right" size={18} /></a>
          ))}</div>
        </section>
      ))}
    </Page>
  )
}
