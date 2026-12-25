import { useSyncExternalStore } from 'react'
import { listenTex } from '../../content/spoken'
import { lessonMeta } from '../../content/library'
import { subject } from '../../content/curriculum'
import { get, remove, set } from '../../storage/store'
import { langOf, pieces, voicesFor } from './text'
import info from 'virtual:erklaert'

/**
 * Ein Player für die ganze App. „erklaert“ spielt eine fertige Audiodatei und läuft beim Blättern weiter.
 * „vorlesen“ nutzt die Sprachausgabe des Geräts, liest den sichtbaren Text der Lektion und endet beim Verlassen.
 */
export interface State { mode: 'erklaert' | 'vorlesen'; lesson: string; playing: boolean; t: number; dur: number; at: number; label: string; err?: string }
let state: State | null = null
const subs = new Set<() => void>()
const put = (s: State | null) => { state = s; subs.forEach((f) => f()) }
const patch = (p: Partial<State>) => { if (state) put({ ...state, ...p }) }
export const useSpeech = () => useSyncExternalStore((f) => { subs.add(f); return () => { subs.delete(f) } }, () => state)
export const explained = (id: string) => info[id]
export const RATES = [0.8, 0.9, 1, 1.15, 1.3, 1.5]
export const rate = () => get<number>('set:tempo') ?? 1
export function setRate(r: number) {
  set('set:tempo', r)
  if (audio) audio.playbackRate = r
  if (state?.mode === 'vorlesen' && state.playing) speakFrom(state.at)
}
/** Ton auch bei stummgeschaltetem iPhone, wie bei Podcasts. */
function session() { const s = (navigator as { audioSession?: { type: string } }).audioSession; if (s) try { s.type = 'playback' } catch { /* ältere Version */ } }

/* ---------- Erklärung (Audiodatei) ---------- */
let audio: HTMLAudioElement | null = null
let saved = 0
export const paraAt = (id: string, t: number) => Math.max(0, (info[id]?.at ?? []).filter((x) => x <= t + 0.15).length - 1)
function keep() {
  if (!audio || state?.mode !== 'erklaert' || audio.currentTime < 3) return
  if (audio.duration - audio.currentTime < 8) remove('hoer:' + state.lesson)
  else set('hoer:' + state.lesson, Math.floor(audio.currentTime))
  saved = audio.currentTime
}
function element() {
  if (audio) return audio
  const a = audio = new Audio()
  a.preload = 'auto'
  const mine = () => state?.mode === 'erklaert'
  a.ontimeupdate = () => { if (!mine()) return; const at = paraAt(state!.lesson, a.currentTime); if (at !== state!.at || Math.abs(a.currentTime - state!.t) >= 0.5) patch({ t: a.currentTime, at }); if (Math.abs(a.currentTime - saved) > 10) keep() }
  a.onplay = () => { if (mine()) patch({ playing: true, err: undefined }) }
  a.onpause = () => { if (mine()) { patch({ playing: false }); keep() } }
  a.onended = () => { if (!mine()) return; set('gehoert:' + state!.lesson, true); remove('hoer:' + state!.lesson); patch({ playing: false }) }
  a.onerror = () => { if (mine()) patch({ playing: false, err: navigator.onLine ? 'Die Erklärung konnte nicht geladen werden.' : 'Diese Erklärung ist noch nicht offline gespeichert. Du kannst sie in den Einstellungen laden.' }) }
  return a
}
export const audioUrl = (id: string) => `./media/erklaert/${id}.mp3?v=${info[id].v}`
export function explain(id: string, from?: number) {
  const same = state?.mode === 'erklaert' && state.lesson === id && !state.err, a = element(), meta = lessonMeta(id)
  if (!same) {
    stop()
    const t = from ?? get<number>('hoer:' + id) ?? 0
    put({ mode: 'erklaert', lesson: id, playing: true, t, dur: info[id].sec, at: paraAt(id, t), label: '' })
    a.src = audioUrl(id); saved = t
    if (t) { const seek = () => { a.currentTime = t; a.removeEventListener('loadedmetadata', seek) }; a.addEventListener('loadedmetadata', seek) }
  } else if (from !== undefined) seekTo(from)
  session(); a.defaultPlaybackRate = a.playbackRate = rate()
  a.play().catch((e: Error) => { if (e.name !== 'AbortError' && state?.lesson === id) patch({ playing: false }) })
  if ('mediaSession' in navigator && meta) {
    const ms = navigator.mediaSession
    ms.metadata = new MediaMetadata({ title: meta.title, artist: `Lumora · ${subject(meta.subject)?.name ?? ''}`, artwork: [{ src: './icons/icon-512.png', sizes: '512x512', type: 'image/png' }] })
    const on = (k: MediaSessionAction, f: MediaSessionActionHandler) => { try { ms.setActionHandler(k, f) } catch { /* nicht unterstützt */ } }
    on('play', () => void a.play()); on('pause', () => a.pause()); on('seekbackward', () => skip(-1)); on('seekforward', () => skip(1)); on('seekto', (d) => { if (d.seekTime !== undefined) seekTo(d.seekTime) })
  }
}
export function seekTo(t: number) {
  if (!audio || !state) return
  t = Math.min(Math.max(0, t), state.dur - 0.5)
  if (audio.readyState > 0) audio.currentTime = t
  patch({ t, at: paraAt(state.lesson, t) })
}

/* ---------- Vorlesen (Sprachausgabe des Geräts) ---------- */
interface Item { el: HTMLElement; text: string; label: string }
let items: Item[] = [], piece = 0, run = 0, lit: HTMLElement | null = null
export let current: SpeechSynthesisUtterance | null = null // Referenz halten, sonst kommt „end“ manchmal nicht
export const canSpeak = () => typeof speechSynthesis !== 'undefined' && typeof SpeechSynthesisUtterance !== 'undefined'
/** Sichtbarer Text eines Elements, Formeln in Worten, ohne Bedienelemente. */
export function textOf(el: HTMLElement): string {
  const c = el.cloneNode(true) as HTMLElement
  c.querySelectorAll('[data-tex]').forEach((x) => x.replaceWith(' ' + listenTex((x as HTMLElement).dataset.tex!) + ' '))
  c.querySelectorAll('button,svg,.lab,[aria-hidden=true],script').forEach((x) => x.remove())
  c.querySelectorAll('td,th').forEach((x) => x.append(' . '))
  return (el.dataset.tex !== undefined ? listenTex(el.dataset.tex) : c.textContent ?? '').replace(/\s+/g, ' ').trim()
}
export function collect(root: HTMLElement): Item[] {
  const out: Item[] = []
  for (const sec of root.querySelectorAll<HTMLElement>('section[data-lesen]')) {
    const label = sec.querySelector('h2')?.textContent ?? ''
    for (const el of sec.querySelectorAll<HTMLElement>('h2,h3,p,li,.terms > div,tbody tr,blockquote,.math,.call > header,.src-text')) {
      if (el.closest('.task,.vis,.card,.notice,pre') || el.closest('details:not([open])') || el.parentElement!.closest('li,.src-text,blockquote,tbody')) continue
      let text = textOf(el)
      if (el.matches('.terms > div')) text = [...el.children].map((x) => textOf(x as HTMLElement)).join(': ')
      if (el.matches('.math') && text.length > 160) text = '' // lange Rechnungen sind gesprochen nicht verständlich
      if (/[\p{L}\d]/u.test(text)) out.push({ el, text: text.replace(/[\s,;:…]+$/, '').replace(/(?<![.!?])$/, '.'), label })
    }
  }
  return out
}
function light(el: HTMLElement | null) {
  lit?.removeAttribute('data-spoken'); lit = el
  if (!el) return
  el.setAttribute('data-spoken', '')
  const r = el.getBoundingClientRect(), h = innerHeight
  if (r.top < 70 || r.bottom > h * 0.72) scrollBy({ top: r.top - h * 0.22, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
}
const voice = (lang: 'de' | 'en') => { const vs = voicesFor(speechSynthesis.getVoices(), lang), want = get<string>('set:stimme-' + lang); return vs.find((v) => v.voiceURI === want) ?? vs[0] }
export function utter(text: string, lang: 'de' | 'en') {
  const u = new SpeechSynthesisUtterance(text), v = voice(lang)
  u.lang = v?.lang ?? (lang === 'de' ? 'de-DE' : 'en-GB'); if (v) u.voice = v
  u.rate = rate()
  return u
}
function speakFrom(i: number, k = 0) {
  const my = ++run, busy = speechSynthesis.speaking || speechSynthesis.pending
  speechSynthesis.cancel()
  if (!state || i >= items.length) { light(null); return put(null) }
  const it = items[i]
  piece = k
  patch({ at: i, label: it.label, playing: true, err: undefined })
  light(it.el)
  const ps = pieces(it.text)
  const say = () => {
    if (my !== run) return
    if (piece >= ps.length) return speakFrom(i + 1)
    const u = current = utter(ps[piece], langOf(ps[piece]))
    const slow = setTimeout(() => { if (my === run) { run++; speechSynthesis.cancel(); patch({ playing: false, err: 'Die Stimme deines Geräts antwortet nicht. Tippe noch einmal auf Abspielen oder wähle in den Einstellungen eine andere Stimme.' }) } }, 6000)
    u.onstart = () => clearTimeout(slow)
    u.onend = () => { clearTimeout(slow); if (my === run) { piece++; say() } }
    u.onerror = () => { clearTimeout(slow); if (my === run) { run++; patch({ playing: false, err: 'Das Vorlesen wurde unterbrochen. Tippe auf Abspielen, um weiterzuhören.' }) } }
    speechSynthesis.speak(u)
  }
  // Safari verwirft neue Äußerungen, die direkt auf cancel() folgen. Der erste Start muss dagegen sofort in der Berührung liegen.
  if (busy) setTimeout(say, 80); else say()
}
export function readAloud(id: string, root: HTMLElement, from?: HTMLElement) {
  stop()
  items = collect(root)
  if (!items.length) return
  const near = from ? items.findIndex((x) => x.el === from || x.el.contains(from) || from.contains(x.el)) : items.findIndex((x) => x.el.getBoundingClientRect().bottom > 60)
  session()
  put({ mode: 'vorlesen', lesson: id, playing: true, t: 0, dur: items.length, at: 0, label: '' })
  speakFrom(Math.max(0, near))
}

/* ---------- Gemeinsame Bedienung ---------- */
export function toggle() {
  if (!state) return
  if (state.mode === 'erklaert') return state.playing ? audio?.pause() : explain(state.lesson)
  if (state.playing) { run++; speechSynthesis.cancel(); patch({ playing: false }) } else speakFrom(state.at, piece)
}
/** Erklärung: 15 Sekunden. Vorlesen: ein Absatz. */
export function skip(d: 1 | -1) {
  if (!state) return
  if (state.mode === 'erklaert') return seekTo((audio?.currentTime ?? state.t) + 15 * d)
  const to = Math.min(Math.max(0, state.at + d), items.length - 1)
  if (state.playing) speakFrom(to); else { piece = 0; patch({ at: to, label: items[to].label }); light(items[to].el) }
}
export function stop() {
  if (!state) return
  if (state.mode === 'erklaert') { audio?.pause(); keep() } else { run++; speechSynthesis.cancel(); current = null; light(null); items = [] }
  put(null)
}
