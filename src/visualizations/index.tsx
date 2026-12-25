import { lazy, Suspense, useEffect, useState, type ComponentType } from 'react'
import { Icon } from '../design-system/Icon'
import { cvar } from '../design-system/ui'
import type { SubjectId } from '../content/types'

export type VisProps = { params: Record<string, string> }
interface Entry { title: string; hint: string; subject: SubjectId; wide?: boolean; C: ComponentType<VisProps> }
const L = <K extends string>(load: () => Promise<Record<K, ComponentType<VisProps>>>, k: K) => lazy(() => load().then((m) => ({ default: m[k] })))
const bio = () => import('./biology'), bio3 = () => import('./dna'), che = () => import('./chemistry'), mol = () => import('./molecules')
const phy = () => import('./mechanics'), opt = () => import('./optics'), ast = () => import('./astronomy'), sol = () => import('./solar')
const mth = () => import('./mathematics'), sld = () => import('./solids'), soc = () => import('./society'), inf = () => import('./informatics')
const ext = () => import('./extra'), sky = () => import('./sky')

export const VISUALS: Record<string, Entry> = {
  dna: { title: 'DNA-Doppelhelix und Replikation', hint: 'Drehen, zoomen, Bausteine antippen, Strang verdoppeln', subject: 'bio', wide: true, C: L(bio3, 'Dna') },
  proteinsynthese: { title: 'Vom Gen zum Protein', hint: 'Schritt für Schritt übersetzen und eine Base verändern', subject: 'bio', C: L(bio, 'ProteinSynthesis') },
  meiose: { title: 'Mitose und Meiose im Vergleich', hint: 'Phasen durchgehen und Chromosomen verfolgen', subject: 'bio', C: L(bio, 'CellDivision') },
  kreuzung: { title: 'Kreuzungsschema', hint: 'Eltern wählen und Nachkommen auszählen', subject: 'bio', wide: true, C: L(bio, 'Punnett') },
  stammbaum: { title: 'Stammbäume analysieren', hint: 'Erbgang vermuten und auf Widersprüche prüfen', subject: 'bio', wide: true, C: L(ext, 'Pedigree') },
  selektion: { title: 'Selektion in einer Population', hint: 'Untergrund ändern und Generationen beobachten', subject: 'bio', wide: true, C: L(bio, 'Selection') },
  molekuel: { title: 'Molekülmodelle', hint: 'Moleküle drehen und funktionelle Gruppen finden', subject: 'che', wide: true, C: L(mol, 'Molecules') },
  polymer: { title: 'Ketten und Netze in Kunststoffen', hint: 'Erwärmen und ziehen, dann vergleichen', subject: 'che', wide: true, C: L(ext, 'Polymers') },
  gleichgewicht: { title: 'Estergleichgewicht', hint: 'Stoffmengen ändern und die Einstellung verfolgen', subject: 'che', wide: true, C: L(che, 'Equilibrium') },
  titration: { title: 'Titration am Rechner', hint: 'Maßlösung zugeben, pH-Wert und Leitfähigkeit ablesen', subject: 'che', wide: true, C: L(che, 'Titration') },
  ebene: { title: 'Kräfte an der geneigten Ebene', hint: 'Winkel, Masse und Reibung ändern', subject: 'phy', wide: true, C: L(phy, 'Incline') },
  bremsen: { title: 'Anhalteweg', hint: 'Tempo, Reaktionszeit und Fahrbahn ändern', subject: 'phy', wide: true, C: L(phy, 'Braking') },
  schwingung: { title: 'Pendel und Federschwinger', hint: 'Bewegung und y(t)-Diagramm gemeinsam sehen', subject: 'phy', wide: true, C: L(phy, 'Oscillator') },
  resonanz: { title: 'Resonanzkurve', hint: 'Anregungsfrequenz über die Eigenfrequenz schieben', subject: 'phy', wide: true, C: L(phy, 'Resonance') },
  welle: { title: 'Wellen überlagern', hint: 'Zwei Wellen einstellen und addieren', subject: 'phy', wide: true, C: L(phy, 'Superposition') },
  interferenz: { title: 'Zwei Kreiswellen', hint: 'Abstand und Wellenlänge verändern', subject: 'phy', wide: true, C: L(opt, 'Ripple') },
  brechung: { title: 'Brechung und Totalreflexion', hint: 'Einfallswinkel und Stoffe wählen', subject: 'phy', wide: true, C: L(opt, 'Refraction') },
  spalt: { title: 'Doppelspalt und Gitter', hint: 'Wellenlänge und Spaltabstand ändern', subject: 'phy', wide: true, C: L(opt, 'Slits') },
  linse: { title: 'Bilder an der Sammellinse', hint: 'Gegenstand verschieben und Bildweite ablesen', subject: 'phy', wide: true, C: L(ext, 'Lens') },
  himmel: { title: 'Himmelshalbkugel', hint: 'Sonnenbahn für Ort, Datum und Uhrzeit', subject: 'phy', wide: true, C: L(sky, 'Sky') },
  kepler: { title: 'Ellipsenbahn und Flächensatz', hint: 'Bahnform ändern und Geschwindigkeit vergleichen', subject: 'phy', wide: true, C: L(ext, 'Kepler') },
  sonnensystem: { title: 'Sonnensystem', hint: 'Planetenbahnen aus echten Bahndaten', subject: 'phy', wide: true, C: L(sol, 'SolarSystem') },
  hrd: { title: 'Hertzsprung-Russell-Diagramm', hint: 'Sterne antippen und Radien vergleichen', subject: 'phy', wide: true, C: L(ast, 'HRD') },
  graph: { title: 'Funktionen und ihre Parameter', hint: 'c · f(d · x + e) + g untersuchen', subject: 'mat', wide: true, C: L(mth, 'Grapher') },
  einheitskreis: { title: 'Einheitskreis', hint: 'Punkt ziehen, Sinus und Kosinus ablesen', subject: 'mat', C: L(mth, 'UnitCircle') },
  dreieck: { title: 'Sinussatz und Kosinussatz', hint: 'Ecken verschieben und beide Sätze prüfen', subject: 'mat', wide: true, C: L(mth, 'Triangle') },
  koerper: { title: 'Körper berechnen', hint: 'Maße ändern, Volumen und Oberfläche sehen', subject: 'mat', wide: true, C: L(sld, 'Solids') },
  wuerfel: { title: 'Augensummen', hint: 'Würfeln und mit der Verteilung vergleichen', subject: 'mat', wide: true, C: L(mth, 'Dice') },
  zinsen: { title: 'Sparen und Tilgen', hint: 'Zinssatz, Rate und Laufzeit ändern', subject: 'mat', wide: true, C: L(mth, 'Interest') },
  zeitstrahl: { title: 'Zeitleiste', hint: 'Ereignisse antippen und einordnen', subject: 'ges', C: L(soc, 'Timeline') },
  markt: { title: 'Preisbildung am Markt', hint: 'Angebot und Nachfrage verschieben', subject: 'grw', wide: true, C: L(soc, 'Market') },
  enso: { title: 'El Niño im Pazifik', hint: 'Normaljahr und El Niño vergleichen', subject: 'geo', C: L(soc, 'Enso') },
  regex: { title: 'Reguläre Ausdrücke testen', hint: 'Muster eingeben und Treffer sehen', subject: 'inf', C: L(inf, 'Regex') },
  algorithmus: { title: 'Sortieren Schritt für Schritt', hint: 'Code und Daten gemeinsam verfolgen', subject: 'inf', wide: true, C: L(inf, 'Sorting') },
}

export function Visual({ id, params = {}, bare }: { id: string; params?: Record<string, string>; bare?: boolean }) {
  const v = VISUALS[id]
  const [full, setFull] = useState(false)
  useEffect(() => {
    if (!full) return
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') setFull(false) }
    document.body.style.overflow = 'hidden'; addEventListener('keydown', k)
    return () => { document.body.style.overflow = ''; removeEventListener('keydown', k) }
  }, [full])
  if (!v) return <p className="notice bad">Modell „{id}“ fehlt.</p>
  return (
    <figure className={'vis no-print' + (v.wide ? ' wide' : '') + (full ? ' full' : '')} style={{ margin: 0, ...cvar(v.subject) }}>
      <header><div className="grow">{!bare && <h4>{v.title}</h4>}<p>{v.hint}</p></div><button className="iconbtn" aria-label={full ? 'Verkleinern' : 'Bildschirmfüllend anzeigen'} onClick={() => setFull(!full)}><Icon n={full ? 'x' : 'expand'} /></button></header>
      <Suspense fallback={<p className="small" style={{ padding: 18 }}>Modell wird geladen …</p>}><v.C params={params} /></Suspense>
    </figure>
  )
}
