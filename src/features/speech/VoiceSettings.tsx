import { useEffect, useState } from 'react'
import { Icon } from '../../design-system/Icon'
import { useValue } from '../../storage/store'
import { canSpeak, stop, utter } from './player'
import { voicesFor } from './text'

export function VoiceSettings() {
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]), [want, setWant] = useValue<string>('set:stimme-de', '')
  useEffect(() => {
    if (!canSpeak()) return
    const load = () => setVoices(voicesFor(speechSynthesis.getVoices(), 'de'))
    load(); speechSynthesis.addEventListener?.('voiceschanged', load)
    const t = setTimeout(load, 800) // Safari meldet nachgeladene Stimmen nicht immer
    return () => { clearTimeout(t); speechSynthesis.removeEventListener?.('voiceschanged', load) }
  }, [])
  return (
    <section className="card stack"><h2 className="h2">Vorlesestimme</h2>
      <p className="small">„Seite vorlesen“ nutzt eine Stimme deines Geräts. Besser klingende Stimmen lädst du kostenlos in den iPad-Einstellungen unter „Bedienungshilfen“, dort im Bereich für gesprochene Inhalte unter „Stimmen“. Apple gibt nicht jede davon an Web-Apps weiter.</p>
      {voices.length ? <div className="row wrap">
        <select className="field" style={{ width: 'auto', maxWidth: '100%' }} aria-label="Deutsche Stimme" value={want} onChange={(e) => setWant(e.target.value)}><option value="">Automatisch ({voices[0].name})</option>{voices.map((v) => <option key={v.voiceURI} value={v.voiceURI}>{v.name}</option>)}</select>
        <button className="btn" onClick={() => { stop(); speechSynthesis.cancel(); setTimeout(() => speechSynthesis.speak(utter('So klinge ich. Zellen, Funktionen, Balladen: Ich lese dir jede Lektion vor.', 'de')), 80) }}><Icon n="sound" size={19} />Probe hören</button>
      </div> : <p className="notice">Auf diesem Gerät wurde keine deutsche Stimme gefunden.</p>}
    </section>
  )
}
