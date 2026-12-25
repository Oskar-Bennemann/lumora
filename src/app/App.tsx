import { Component, lazy, Suspense, useEffect, type ReactNode } from 'react'
import { Icon } from '../design-system/Icon'
import { cvar } from '../design-system/ui'
import { subjects } from '../content/curriculum'
import { storageError, useStore } from '../storage/store'
import { applyUpdate, useUpdate } from './pwa'
import { useRoute } from './router'
import { Home } from '../features/home/Home'
import { PlayerBar } from '../features/speech/PlayerBar'
import { Subjects, SubjectPage } from '../features/subject/Subjects'

const LessonPage = lazy(() => import('../features/lesson/LessonPage'))
const SearchPage = lazy(() => import('../features/search/SearchPage'))
const LibraryPage = lazy(() => import('../features/library/LibraryPage'))
const CalendarPage = lazy(() => import('../features/calendar/CalendarPage'))
const SettingsPage = lazy(() => import('../features/settings/SettingsPage'))
const SourcesPage = lazy(() => import('../features/settings/SourcesPage'))
const BlfPage = lazy(() => import('../features/blf/BlfPage'))
const PracticePage = lazy(() => import('../features/practice/PracticePage'))
const HoerenPage = lazy(() => import('../features/speech/HoerenPage'))
const VisPage = lazy(() => import('../features/subject/VisPage'))

class Boundary extends Component<{ children: ReactNode; k: string }, { err?: Error }> {
  state: { err?: Error } = {}
  static getDerivedStateFromError(err: Error) { return { err } }
  componentDidUpdate(p: { k: string }) { if (p.k !== this.props.k && this.state.err) this.setState({ err: undefined }) }
  render() {
    if (!this.state.err) return this.props.children
    return (
      <div className="page"><div className="card stack">
        <h2 className="h2">Diese Seite konnte nicht geladen werden</h2>
        <p className="small">{this.state.err.message}</p>
        <div className="row wrap"><button className="btn primary" onClick={() => location.reload()}>Neu laden</button><a className="btn" href="#/">Zur Startseite</a></div>
      </div></div>
    )
  }
}
function view(r: string[]) {
  switch (r[0]) {
    case undefined: return <Home />
    case 'faecher': return <Subjects />
    case 'fach': return <SubjectPage id={r[1]} />
    case 'lektion': return <LessonPage key={r[1]} id={r[1]} target={r[2]} />
    case 'blf': return <BlfPage route={r.slice(1)} />
    case 'ueben': return <PracticePage route={r.slice(1)} />
    case 'hoeren': return <HoerenPage id={r[1]} />
    case 'suche': return <SearchPage />
    case 'ich': return <LibraryPage />
    case 'kalender': return <CalendarPage />
    case 'modelle': return <VisPage id={r[1]} />
    case 'einstellungen': return <SettingsPage />
    case 'quellen': return <SourcesPage />
    default: return <div className="page"><h1 className="title">Seite nicht gefunden</h1><p><a href="#/">Zur Startseite</a></p></div>
  }
}
const TABS: [string, string, string, string[]][] = [
  ['', 'Start', 'home', ['']], ['faecher', 'Fächer', 'grid', ['faecher', 'fach', 'lektion', 'modelle']],
  ['blf', 'BLF 2027', 'target', ['blf']], ['suche', 'Suche', 'search', ['suche']],
  ['ich', 'Mein Bereich', 'person', ['ich', 'ueben', 'hoeren', 'kalender', 'einstellungen', 'quellen']],
]
const SIDE: [string, string, string][] = [['', 'Start', 'home'], ['blf', 'BLF 2027', 'target'], ['ueben', 'Üben', 'cards'], ['hoeren', 'Hören', 'sound'], ['kalender', 'Lernkalender', 'calendar'], ['modelle', 'Modelle', 'expand'], ['suche', 'Suche', 'search'], ['ich', 'Mein Bereich', 'person'], ['einstellungen', 'Einstellungen', 'gear']]

export function App() {
  const r = useRoute()
  useStore()
  const update = useUpdate()
  const path = r.join('/')
  const top = r[0] ?? ''
  useEffect(() => { if (!(r[0] === 'lektion' && r[2])) scrollTo(0, 0) }, [path])
  return (
    <div className="app">
      <aside className="side">
        <a className="brand" href="#/"><img src="./icons/icon.svg" alt="" />Lumora</a>
        <nav aria-label="Hauptnavigation">
          {SIDE.map(([p, t, i]) => <a key={p} href={'#/' + p} aria-current={top === p ? 'page' : undefined}><Icon n={i} />{t}</a>)}
        </nav>
        <nav aria-label="Fächer">
          <h2>Fächer</h2>
          {subjects.map((s) => <a key={s.id} style={cvar(s.id)} href={'#/fach/' + s.id} aria-current={top === 'fach' && r[1] === s.id ? 'page' : undefined}><Icon n={s.id} />{s.name}</a>)}
        </nav>
      </aside>
      <main>
        {storageError && <p className="notice bad" role="alert" style={{ marginBottom: 16 }}>Dein Fortschritt kann auf diesem Gerät gerade nicht gespeichert werden ({storageError}). Prüfe, ob Safari im privaten Modus läuft.</p>}
        {update && <div className="notice good row between" style={{ marginBottom: 16 }}>Eine neue Version ist bereit.<button className="btn" onClick={applyUpdate}>Aktualisieren</button></div>}
        <Boundary k={path}><Suspense fallback={<p className="small" role="status">Wird geladen …</p>}>{view(r)}</Suspense></Boundary>
      </main>
      <PlayerBar />
      <nav className="tabs" aria-label="Hauptnavigation">
        {TABS.map(([p, t, i, own]) => <a key={p} href={'#/' + p} aria-current={own.includes(top) ? 'page' : undefined}><Icon n={i} size={25} />{t}</a>)}
      </nav>
    </div>
  )
}
