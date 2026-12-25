import { useEffect } from 'react'
import { lessonMeta } from '../../content/library'
import { Icon } from '../../design-system/Icon'
import { cvar, de } from '../../design-system/ui'
import { useStore } from '../../storage/store'
import { rate, RATES, seekTo, setRate, skip, stop, toggle, useSpeech } from './player'

export const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

export function PlayerBar() {
  useStore()
  const s = useSpeech(), on = !!s
  useEffect(() => { document.documentElement.toggleAttribute('data-player', on) }, [on])
  if (!s) return null
  const m = lessonMeta(s.lesson), ex = s.mode === 'erklaert', r = rate()
  return (
    <section className="player no-print" aria-label="Player" style={cvar(m?.subject)}>
      {s.err && <p className="notice bad" role="alert">{s.err}</p>}
      {ex && <div className="seek"><span className="num">{clock(s.t)}</span><input type="range" aria-label="Stelle in der Erklärung" aria-valuetext={`${clock(s.t)} von ${clock(s.dur)}`} min={0} max={s.dur} step={1} value={Math.min(s.t, s.dur)} onChange={(e) => seekTo(+e.target.value)} /><span className="num">{clock(s.dur)}</span></div>}
      <div className="row" style={{ gap: 4 }}>
        <a className="grow" href={ex ? '#/hoeren/' + s.lesson : '#/lektion/' + s.lesson} onClick={(e) => { if (!ex) e.preventDefault() }}><b>{m?.title}</b><span>{ex ? 'Erklärung, Text mitlesen' : `Vorlesen: ${s.label}`}</span></a>
        <button className="iconbtn" aria-label={ex ? '15 Sekunden zurück' : 'Vorheriger Absatz'} onClick={() => skip(-1)}><Icon n="back" /></button>
        <button className="play" aria-label={s.playing ? 'Pause' : 'Abspielen'} onClick={toggle}><Icon n={s.playing ? 'pause' : 'play'} size={24} fill={!s.playing} /></button>
        <button className="iconbtn" aria-label={ex ? '15 Sekunden vor' : 'Nächster Absatz'} onClick={() => skip(1)}><Icon n="forward" /></button>
        <button className="iconbtn num" style={{ fontWeight: 650, fontSize: '.88rem' }} aria-label={`Tempo ${de(r)}-fach, ändern`} onClick={() => setRate(RATES[(RATES.indexOf(r) + 1) % RATES.length])}>{de(r)}×</button>
        <button className="iconbtn" aria-label="Player schließen" onClick={stop}><Icon n="x" size={20} /></button>
      </div>
    </section>
  )
}
