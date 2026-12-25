import { useEffect, useRef, useState } from 'react'
import { applyAppearance, type Theme } from '../../app/appearance'
import { Icon } from '../../design-system/Icon'
import { Page, Seg } from '../../design-system/ui'
import { makeBackup, mergeRecords, parseBackup } from '../../storage/backup'
import { apply, snapshot, useValue, wipe } from '../../storage/store'

export default function SettingsPage() {
  const [theme, setTheme] = useValue<Theme>('set:theme', 'auto')
  const [scale, setScale] = useValue<number>('set:scale', 1)
  const [msg, setMsg] = useState<{ ok: boolean; t: string }>()
  const [media, setMedia] = useState<'idle' | 'busy' | 'ok' | 'err'>('idle')
  const [ask, setAsk] = useState(false)
  const file = useRef<HTMLInputElement>(null)
  useEffect(() => applyAppearance(theme, scale), [theme, scale])
  useEffect(() => {
    const sw = navigator.serviceWorker
    if (!sw) return
    const on = (e: MessageEvent) => { if (e.data === 'media-cached') setMedia('ok'); if (e.data === 'media-failed') setMedia('err') }
    sw.addEventListener('message', on)
    return () => sw.removeEventListener('message', on)
  }, [])
  const exportData = async () => {
    const name = `lumora-backup-${new Date().toISOString().slice(0, 10)}.json`
    const f = new File([JSON.stringify(makeBackup(snapshot()))], name, { type: 'application/json' })
    // Auf iPhone und iPad öffnet das den Teilen-Dialog (AirDrop, „In Dateien sichern“).
    if (navigator.canShare?.({ files: [f] }) && matchMedia('(pointer: coarse)').matches) {
      try { await navigator.share({ files: [f] }); return setMsg({ ok: true, t: 'Backup weitergegeben.' }) } catch (e) { if ((e as Error).name === 'AbortError') return }
    }
    const a = document.createElement('a')
    a.href = URL.createObjectURL(f); a.download = name; a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 5000)
    setMsg({ ok: true, t: `Backup gespeichert: ${name}` })
  }
  const importData = async (f?: File) => {
    if (!f) return
    try {
      const b = parseBackup(await f.text())
      const fresh = mergeRecords(snapshot(), b.records)
      apply(fresh)
      setMsg({ ok: true, t: fresh.length ? `${fresh.length} Einträge übernommen. Neuere Einträge auf diesem Gerät sind geblieben.` : 'Dieses Gerät ist schon auf dem Stand des Backups.' })
    } catch (e) { setMsg({ ok: false, t: (e as Error).message }) }
    if (file.current) file.current.value = ''
  }
  const loadMedia = () => {
    const c = navigator.serviceWorker?.controller
    if (!c) return setMedia('err')
    setMedia('busy'); c.postMessage('cache-media')
  }
  return (
    <Page title="Einstellungen" back={['ich', 'Mein Bereich']}>
      <section className="card stack"><h2 className="h2">Darstellung</h2>
        <Seg label="Farbmodus" value={theme} onChange={setTheme} options={[['auto', 'Automatisch'], ['light', 'Hell'], ['dark', 'Dunkel']]} />
        <Seg label="Schriftgröße" value={String(scale)} onChange={(v) => setScale(+v)} options={[['0.92', 'Klein'], ['1', 'Normal'], ['1.12', 'Groß'], ['1.25', 'Sehr groß']]} />
      </section>
      <section className="card stack"><h2 className="h2">Zwischen iPhone und iPad übertragen</h2>
        <p className="small">Exportiere auf dem einen Gerät und importiere auf dem anderen. Beide Stände werden zusammengeführt: Bei jedem Eintrag gilt die jüngere Änderung.</p>
        <div className="row wrap"><button className="btn primary" onClick={exportData}>Daten exportieren</button><button className="btn" onClick={() => file.current?.click()}>Daten importieren</button></div>
        <input ref={file} type="file" accept=".json,application/json" hidden onChange={(e) => void importData(e.target.files?.[0])} />
        {msg && <p className={'notice ' + (msg.ok ? 'good' : 'bad')} role="status">{msg.t}</p>}
      </section>
      <section className="card stack"><h2 className="h2">Offline</h2>
        <p className="small">Lektionen und Modelle sind nach dem ersten Öffnen offline verfügbar. Hörtexte werden beim Abspielen gespeichert oder hier alle auf einmal.</p>
        <button className="btn" style={{ justifySelf: 'start' }} disabled={media === 'busy' || media === 'ok'} onClick={loadMedia}>{{ idle: 'Alle Hörtexte laden', busy: 'Wird geladen …', ok: 'Hörtexte sind gespeichert', err: 'Erneut versuchen' }[media]}</button>
        {media === 'err' && <p className="notice bad">Das hat nicht geklappt. Prüfe die Internetverbindung und lade die Seite einmal neu.</p>}
      </section>
      <section className="card stack"><h2 className="h2">Auf dem Home-Bildschirm</h2><p className="small">Öffne Lumora in Safari, tippe auf „Teilen“ und dann auf „Zum Home-Bildschirm“. Die App vom Home-Bildschirm hat einen eigenen Speicher. Übertrage vorhandenen Fortschritt per Export und Import.</p></section>
      <a className="card row" href="#/quellen"><Icon n="book" /><span className="grow">Quellenverzeichnis</span><Icon n="right" size={18} /></a>
      <section className="card stack"><h2 className="h2">Daten löschen</h2><p className="small">Löscht Fortschritt, Notizen, Markierungen und Einstellungen auf diesem Gerät. Exportiere vorher ein Backup.</p>
        {ask ? <div className="row wrap"><button className="btn danger" onClick={() => void wipe().then(() => { setAsk(false); setMsg({ ok: true, t: 'Alle Daten auf diesem Gerät sind gelöscht.' }) })}>Endgültig löschen</button><button className="btn" onClick={() => setAsk(false)}>Abbrechen</button></div> : <button className="btn danger" style={{ justifySelf: 'start' }} onClick={() => setAsk(true)}>Alle Daten löschen</button>}
      </section>
    </Page>
  )
}
