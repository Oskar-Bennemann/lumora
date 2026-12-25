/** Bereitet sichtbaren Text für die Sprachausgabe des Geräts auf. */
const WORDS: [RegExp, string][] = [
  [/\bz\. ?B\./g, 'zum Beispiel'], [/\bd\. ?h\./g, 'das heißt'], [/\bu\. ?a\./g, 'unter anderem'], [/\bbzw\./g, 'beziehungsweise'], [/\bca\./g, 'circa'], [/\busw\./g, 'und so weiter'], [/\bvgl\./gi, 'vergleiche'], [/\bv\. ?Chr\./g, 'vor Christus'], [/\bn\. ?Chr\./g, 'nach Christus'], [/\bNr\./g, 'Nummer'], [/\bMio\./g, 'Millionen'], [/\bMrd\./g, 'Milliarden'], [/\bAbb\./g, 'Abbildung'], [/\bBE\b/g, 'Bewertungseinheiten'],
  [/⟶|→|⇒|⟹/g, ', dann '], [/↔|⇄|⇌/g, ' und '], [/≈/g, ' ungefähr '], [/≠/g, ' ungleich '], [/≤/g, ' kleiner gleich '], [/≥/g, ' größer gleich '], [/·|×/g, ' mal '], [/ = /g, ' gleich '], [/ \+ /g, ' plus '],
  [/(?<=\p{L}|\d) -(?=\p{Lu})/gu, '-'], [/\bmmol\/ml\b/g, 'Millimol pro Milliliter'], [/\bmol\/l\b/g, 'Mol pro Liter'], [/\bg\/mol\b/g, 'Gramm pro Mol'], [/\bg\/l\b/g, 'Gramm pro Liter'], [/\bkg\/m³/g, 'Kilogramm pro Kubikmeter'], [/(?<=\d )m²/g, 'Quadratmeter'], [/(?<=\d )cm²/g, 'Quadratzentimeter'], [/(?<=\d )m³/g, 'Kubikmeter'], [/(?<=\d )cm³/g, 'Kubikzentimeter'], [/(\d) ?: ?(?=\d)/g, '$1 zu '],
  [/(\d) ?km\/h/g, '$1 Kilometer pro Stunde'], [/(\d) ?m\/s²/g, '$1 Meter pro Quadratsekunde'], [/(\d) ?m\/s/g, '$1 Meter pro Sekunde'], [/²/g, ' Quadrat'], [/³/g, ' hoch drei'], [/(\d)[–-](?=\d)/g, '$1 bis '], [/[„“”»«‚‘*_#|]/g, ''],
]
export function speakable(s: string): string {
  for (const [re, to] of WORDS) s = s.replace(re, to)
  return s.replace(/\s+/g, ' ').replace(/ ([,.;:!?)])/g, '$1').replace(/\( /g, '(').replace(/([.!?…,:;])\s*(?:\.\s*)+/g, '$1 ').replace(/,\s*,/g, ',').trim()
}

const DE = new Set('der die das und ist nicht ein eine einen mit von zu den dem des im auf für sich als auch wird sind man du dein deine wie was aus bei oder wenn aber nur noch wir ich er sie es kein keine im am zum zur'.split(' '))
const EN = new Set('the and is not a an with of to on for as also are you your how what from or if but only we i he she it no at was were have has had would will be been by that this they their there my his her'.split(' '))
/** Sprache eines Satzes. Im Zweifel Deutsch, damit einzelne englische Wörter nicht die Stimme wechseln. */
export function langOf(s: string): 'de' | 'en' {
  const w = s.toLowerCase().match(/[a-zäöüß]+/g) ?? []
  if (/[äöüß]/i.test(s) || w.length < 3) return 'de'
  const de = w.filter((x) => DE.has(x)).length, en = w.filter((x) => EN.has(x)).length
  return en > de && en / w.length >= 0.2 ? 'en' : 'de'
}

/** Zerlegt in kurze Sprechstücke. Lange Äußerungen brechen manche Geräte ab. */
export function pieces(text: string, max = 200): string[] {
  const out: string[] = []
  // Am Doppelpunkt nur trennen, wenn danach die Sprache wechselt.
  const parts = speakable(text).split(/(?<=[.!?…])\s+(?=\S)/).flatMap((s) => { const i = s.indexOf(': '); return i > 0 && langOf(s.slice(0, i)) !== langOf(s.slice(i + 2)) ? [s.slice(0, i + 1), s.slice(i + 2)] : [s] })
  for (const s of parts) {
    let rest = s
    while (rest.length > max) {
      const cut = Math.max(rest.lastIndexOf(', ', max), 0) || Math.max(rest.lastIndexOf(' ', max), 0) || max
      out.push(rest.slice(0, cut + 1).trim()); rest = rest.slice(cut + 1).trim()
    }
    const prev = out.at(-1)
    // Abkürzungen und Ordnungszahlen („19. Jahrhundert“) sind kein Satzende.
    if (prev && /(?:\b\d{1,2}|\b[A-Za-zÄÖÜ])\.$/.test(prev) && prev.length + rest.length < max) out[out.length - 1] = prev + ' ' + rest
    else if (/[\p{L}\d]/u.test(rest)) out.push(rest)
  }
  return out
}

/** Beste deutsche oder englische Stimme: Wunsch, dann Premium oder Erweitert, dann eine natürliche Standardstimme. */
const ROBOT = /\b(Eddy|Flo|Grandma|Grandpa|Oma|Opa|Reed|Rocko|Sandy|Shelley|Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Fred|Good News|Jester|Junior|Kathy|Organ|Ralph|Superstar|Trinoids|Whisper|Wobble|Zarvox)\b/i
export interface VoiceLike { name: string; lang: string; voiceURI: string; default?: boolean; localService?: boolean }
export function voicesFor<V extends VoiceLike>(all: V[], lang: 'de' | 'en'): V[] {
  const main = lang === 'de' ? 'de-de' : 'en-gb'
  const score = (v: V) => (/premium/i.test(v.name + v.voiceURI) ? 40 : 0) + (/enhanced|erweitert/i.test(v.name + v.voiceURI) ? 30 : 0) + (/siri/i.test(v.name + v.voiceURI) ? 20 : 0) - (ROBOT.test(v.name) ? 50 : 0) + (v.lang.replace('_', '-').toLowerCase() === main ? 10 : 0) + (v.localService ? 5 : 0) + (v.default ? 2 : 0)
  return all.filter((v) => v.lang.toLowerCase().startsWith(lang)).sort((a, b) => score(b) - score(a))
}
