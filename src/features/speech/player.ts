import { useSyncExternalStore } from 'react'
import { listenTex } from '../../content/spoken'
import { lessonMeta } from '../../content/library'
import { subject } from '../../content/curriculum'
import { get, remove, set } from '../../storage/store'
import { isCode, mark, speakable } from './text'
import info from 'virtual:erklaert'
import pages from 'virtual:vorlesen'

/**
 * Ein Player für die ganze App, beide Arten sind fertige Aufnahmen (scripts/sprache.py).
 * „erklaert“ läuft beim Blättern weiter. „vorlesen“ hebt den gelesenen Absatz der Lektion hervor und endet beim Verlassen.
 */
export interface State { mode: 'erklaert' | 'vorlesen'; lesson: string; playing: boolean; t: number; dur: number; at: number; label: string; err?: string }
let state: State | null = null
const subs = new Set<() => void>()
const put = (s: State | null) => { state = s; subs.forEach((f) => f()) }
const patch = (p: Partial<State>) => { if (state) put({ ...state, ...p }) }
export const useSpeech = () => useSyncExternalStore((f) => { subs.add(f); return () => { subs.delete(f) } }, () => state)
export const explained = (id: string) => info[id]
export const readable = (id: string) => pages[id]
export const RATES = [0.8, 0.9, 1, 1.15, 1.3, 1.5]
export const rate = () => get<number>('set:tempo') ?? 1
export function setRate(r: number) {
  set('set:tempo', r)
  if (audio) audio.playbackRate = r
}
/** Ton auch bei stummgeschaltetem iPhone, wie bei Podcasts. */
function session() { const s = (navigator as { audioSession?: { type: string } }).audioSession; if (s) try { s.type = 'playback' } catch { /* ältere Version */ } }

/* ---------- Wiedergabe ---------- */
let audio: HTMLAudioElement | null = null
let saved = 0
let marks: number[] = [] // Startzeiten der Absätze der laufenden Aufnahme
const paraAt = (t: number) => Math.max(0, marks.filter((x) => x <= t + 0.15).length - 1)
/** Neue Stelle: Absatz bestimmen und beim Vorlesen hervorheben. */
function moved(t: number) {
  const at = paraAt(t), jump = at !== state!.at
  if (jump || Math.abs(t - state!.t) >= 0.5) patch({ t, at, label: spots[at]?.label ?? state!.label })
  if (jump && state!.mode === 'vorlesen') light(spots[at]?.el ?? null)
}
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
  a.ontimeupdate = () => { if (!state) return; moved(a.currentTime); if (Math.abs(a.currentTime - saved) > 10) keep() }
  a.onplay = () => patch({ playing: true, err: undefined })
  a.onpause = () => { patch({ playing: false }); keep() }
  a.onended = () => { if (state?.mode === 'vorlesen') return stop(); if (!state) return; set('gehoert:' + state.lesson, true); remove('hoer:' + state.lesson); patch({ playing: false }) }
  a.onerror = () => patch({ playing: false, err: navigator.onLine ? 'Die Aufnahme konnte nicht geladen werden.' : 'Diese Aufnahme ist noch nicht offline gespeichert. Du kannst sie in den Einstellungen laden.' })
  return a
}
function start(mode: State['mode'], id: string, v: string, dur: number, t: number) {
  const a = element()
  put({ mode, lesson: id, playing: true, t, dur, at: paraAt(t), label: spots[paraAt(t)]?.label ?? '' })
  a.src = `./media/${mode}/${id}.mp3?v=${v}`; saved = t
  if (t) { const seek = () => { a.currentTime = t; a.removeEventListener('loadedmetadata', seek) }; a.addEventListener('loadedmetadata', seek) }
  go()
}
function go() {
  const a = element(), id = state!.lesson, meta = lessonMeta(id)
  session(); a.defaultPlaybackRate = a.playbackRate = rate()
  a.play().catch((e: Error) => { if (e.name !== 'AbortError' && state?.lesson === id) patch({ playing: false }) })
  if ('mediaSession' in navigator && meta) {
    const ms = navigator.mediaSession
    ms.metadata = new MediaMetadata({ title: meta.title, artist: `Lumora · ${subject(meta.subject)?.name ?? ''}`, artwork: [{ src: './icons/icon-512.png', sizes: '512x512', type: 'image/png' }] })
    const on = (k: MediaSessionAction, f: MediaSessionActionHandler) => { try { ms.setActionHandler(k, f) } catch { /* nicht unterstützt */ } }
    on('play', () => void a.play()); on('pause', () => a.pause()); on('seekbackward', () => skip(-1)); on('seekforward', () => skip(1)); on('seekto', (d) => { if (d.seekTime !== undefined) seekTo(d.seekTime) })
  }
}
/** Nach einem Ladefehler neu ansetzen, sonst einfach weiterspielen. */
function resume() {
  if (state!.err && audio) { const t = state!.t; audio.load(); audio.addEventListener('loadedmetadata', () => { audio!.currentTime = t }, { once: true }) }
  go()
}
export function explain(id: string, from?: number) {
  if (state?.mode === 'erklaert' && state.lesson === id && !state.err) { if (from !== undefined) seekTo(from); return go() }
  stop()
  marks = info[id].at
  start('erklaert', id, info[id].v, info[id].sec, from ?? get<number>('hoer:' + id) ?? 0)
}
export function seekTo(t: number) {
  if (!audio || !state) return
  t = Math.min(Math.max(0, t), state.dur - 0.5)
  if (audio.readyState > 0) audio.currentTime = t
  moved(t); patch({ t })
}

/* ---------- Seite vorlesen ---------- */
interface Item { el: HTMLElement; text: string; label: string }
let spots: (Item | undefined)[] = [], lit: HTMLElement | null = null
/** Sichtbarer Text eines Elements, Formeln in Worten, ohne Bedienelemente. */
export function textOf(el: HTMLElement): string {
  const c = el.cloneNode(true) as HTMLElement
  c.querySelectorAll('[data-tex]').forEach((x) => x.replaceWith(' ' + listenTex((x as HTMLElement).dataset.tex!) + ' '))
  c.querySelectorAll('button,svg,.lab,[aria-hidden=true],script').forEach((x) => x.remove())
  c.querySelectorAll('td,th,h3,h4,header').forEach((x) => x.append(' . '))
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
      if ((el.matches('.math') && text.length > 160) || isCode(text)) text = '' // lange Rechnungen sind gesprochen nicht verständlich
      text = speakable(text).replace(/[\s,;:…]+$/, '').replace(/(?<![.!?])$/, '.')
      if (/[\p{L}\d]/u.test(text)) out.push({ el, text, label })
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
/** Zugehörige Startzeiten vorab laden, damit der Ton direkt beim Antippen startet. */
export const prepare = (id: string) => pages[id]?.load()
export async function readAloud(id: string, root: HTMLElement, from?: HTMLElement) {
  const { at, h } = await prepare(id)!
  stop()
  // Aufnahme und sichtbare Absätze in gleicher Reihenfolge einander zuordnen. Aufgeklappte Zusätze fehlen in der Aufnahme.
  const items = collect(root).map((x) => ({ ...x, h: mark(x.text) }))
  let k = 0
  marks = at
  spots = h.map((m) => { const j = items.findIndex((x, n) => n >= k && x.h === m); if (j < 0) return undefined; k = j + 1; return items[j] })
  const near = from ? spots.findIndex((x) => x && (x.el === from || x.el.contains(from) || from.contains(x.el))) : spots.findIndex((x) => x && x.el.getBoundingClientRect().bottom > 60)
  const i = Math.max(0, near)
  start('vorlesen', id, pages[id].v, pages[id].sec, i ? at[i] : 0)
  light(spots[i]?.el ?? null)
}
/** Für scripts/vorlesetext.mjs: der Text der offenen Lektion, so wie er aufgenommen wird. */
Object.assign(globalThis, { lesetext: () => collect(document.body).map((x) => (/^H[23]$/.test(x.el.tagName) ? x.el.tagName.toLowerCase() : x.el.tagName === 'LI' ? 'li' : 'p') + '\t' + x.text) })

/* ---------- Gemeinsame Bedienung ---------- */
export function toggle() {
  if (!state) return
  if (state.playing) audio?.pause(); else resume()
}
/** Erklärung: 15 Sekunden. Vorlesen: ein Absatz. */
export function skip(d: 1 | -1) {
  if (!state) return
  if (state.mode === 'erklaert') return seekTo((audio?.currentTime ?? state.t) + 15 * d)
  seekTo(marks[Math.min(Math.max(0, state.at + d), marks.length - 1)])
}
export function stop() {
  if (!state) return
  audio?.pause(); keep(); light(null); spots = []
  put(null)
}
