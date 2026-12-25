/** Bereitet sichtbaren Text für die Aufnahme auf. */
/** Einheiten nach einer Zahl. Nicht bei Größen mit Index wie „m 1 m 2“. */
const UNITS: Record<string, string> = { 'N/m': 'Newton pro Meter', 'mg/l': 'Milligramm pro Liter', 'g/ml': 'Gramm pro Milliliter', 'g/cm³': 'Gramm pro Kubikzentimeter', 'kWh': 'Kilowattstunden', 'MBq': 'Megabecquerel', 'kBq': 'Kilobecquerel', 'Bq': 'Becquerel', '°C': 'Grad Celsius', kHz: 'Kilohertz', MHz: 'Megahertz', Hz: 'Hertz', kN: 'Kilonewton', kJ: 'Kilojoule', kg: 'Kilogramm', mg: 'Milligramm', km: 'Kilometer', cm: 'Zentimeter', mm: 'Millimeter', nm: 'Nanometer', 'µm': 'Mikrometer', ml: 'Milliliter', mmol: 'Millimol', mol: 'Mol', min: 'Minuten', Lj: 'Lichtjahre', AE: 'Astronomische Einheiten', GE: 'Geldeinheiten', kW: 'Kilowatt', MW: 'Megawatt', ms: 'Millisekunden', m: 'Meter', s: 'Sekunden', h: 'Stunden', g: 'Gramm', l: 'Liter', N: 'Newton', J: 'Joule', W: 'Watt', K: 'Kelvin', V: 'Volt' }
const UNIT = new RegExp(`(?<!(?:^|[^\\p{L}])\\p{L} )(\\d) (${Object.keys(UNITS).join('|')})(?![\\p{L}\\d/²³]| \\d| \\p{L}(?!\\p{L}))`, 'gu')
const WORDS: [RegExp, string][] = [
  [/\bz\. ?B\./g, 'zum Beispiel'], [/\bd\. ?h\./g, 'das heißt'], [/\bu\. ?a\./g, 'unter anderem'], [/\bbzw\./g, 'beziehungsweise'], [/\bca\./g, 'circa'], [/\busw\./g, 'und so weiter'], [/\bvgl\./gi, 'vergleiche'], [/\bv\. ?Chr\./g, 'vor Christus'], [/\bn\. ?Chr\./g, 'nach Christus'], [/\bNr\./g, 'Nummer'], [/\bMio\./g, 'Millionen'], [/\bMrd\./g, 'Milliarden'], [/\bAbb\./g, 'Abbildung'], [/\bBE\b/g, 'Bewertungseinheiten'],
  [/⟶|→|⇒|⟹/g, ', dann '], [/↔|⇄|⇌/g, ' und '], [/≈/g, ' ungefähr '], [/≠/g, ' ungleich '], [/≤/g, ' kleiner gleich '], [/≥/g, ' größer gleich '], [/·|×/g, ' mal '], [/ = /g, ' gleich '], [/ \+ /g, ' plus '],
  [/(?<=\p{L}|\d) -(?=\p{Lu})/gu, '-'], [/\bmmol\/ml\b/g, 'Millimol pro Milliliter'], [/\bmmol\/l\b/g, 'Millimol pro Liter'], [/\bmg\/l\b/g, 'Milligramm pro Liter'], [/\bW\/m²/g, 'Watt pro Quadratmeter'], [/\bW\/m hoch 2/g, 'Watt pro Quadratmeter'], [/\(Z\. (?=\d)/g, '(Zeile '], [/⁻/g, ' negativ '], [/⁺/g, ' positiv '], [/\bmol\/l\b/g, 'Mol pro Liter'], [/\bg\/mol\b/g, 'Gramm pro Mol'], [/\bg\/l\b/g, 'Gramm pro Liter'], [/\bkg\/m³/g, 'Kilogramm pro Kubikmeter'], [/(?<=\d )m²/g, 'Quadratmeter'], [/(?<=\d )cm²/g, 'Quadratzentimeter'], [/(?<=\d )m³/g, 'Kubikmeter'], [/(?<=\d )cm³/g, 'Kubikzentimeter'], [/\b(\d{1,2})[:.]00 Uhr/g, '$1 Uhr'], [/\b(\d{1,2})[:.](\d\d) Uhr/g, '$1 Uhr $2'], [/\bkm\/h\b/g, 'Kilometer pro Stunde'], [/(\d) ?: ?(?=\d)/g, '$1 zu '],
  [/(\d) ?km\/h/g, '$1 Kilometer pro Stunde'], [/(\d) ?m\/s²/g, '$1 Meter pro Quadratsekunde'], [/(\d) ?m\/s/g, '$1 Meter pro Sekunde'], [/\bm\/s\b/g, 'Meter pro Sekunde'], [/(\d)\/(?=[a-z]\b)/g, '$1 durch '], [/\$/g, ' Dollar '], [/\*/g, ' Stern '], [/(\S)\|(?=\S)/g, '$1 oder '], [/²/g, ' Quadrat'], [/³/g, ' hoch drei'], [/(\d)[–-](?=\d)/g, '$1 bis '], [/ hoch 2\b(?!,)/g, ' Quadrat'], [/ hoch 3\b(?!,)/g, ' hoch drei'],
  [/ ?== ?/g, ' ist gleich '], [/ ?!= ?/g, ' ungleich '], [/ ?<= ?/g, ' kleiner gleich '], [/ ?>= ?/g, ' größer gleich '], [/ < /g, ' kleiner als '], [/ > /g, ' größer als '], [/ ?= ?/g, ' gleich '], [/−/g, ' minus '], [/<\/?|>/g, ' '],
  [/(\d)″/g, '$1 Bogensekunden'], [/″/g, ' zwei Strich'], [/′/g, ' Strich'], [/π/g, 'Pi'], [/β/g, 'Beta'], [/λ/g, 'Lambda'], [/—/g, ' lang '], [/⏑/g, ' kurz '], [/[₀-₉]/g, ' $& '],
  [/ ?\/ ?\(/g, ' durch '], [/(\d) ?\/ ?(?=\d)/g, '$1 '], [/\bt\/T\b/g, 't durch T'], [/ \/ /g, ', '], [/(\p{L}{2,})\/-?(?=\p{L})/gu, '$1, '], [/\\/g, ' Backslash '], [/\^/g, ' Dach '], [/[{}[\]]/g, ' '], [/[„“”»«‚‘*_#|]/g, ''],
]
export function speakable(s: string): string {
  for (const [re, to] of WORDS) s = s.replace(re, to)
  s = s.replace(/[₀-₉]/g, (c) => String(c.charCodeAt(0) - 0x2080)).replace(/\s+/g, ' ').replace(UNIT, (_, d: string, u: string) => `${d} ${UNITS[u]}`)
    .replace(/(?<![\d,.])1 (Sekunde|Minute|Stunde)n\b/g, '1 $1').replace(/(\d) (Zentim|Millim|Kilom|M)eter Quadrat/g, (_, d: string, m: string) => `${d} Quadrat${m.toLowerCase()}eter`).replace(/(\d) (Zentim|M)eter hoch drei/g, (_, d: string, m: string) => `${d} Kubik${m.toLowerCase()}eter`)
  return s.replace(/\s+/g, ' ').replace(/ ([,.;:!?)])/g, '$1').replace(/\( /g, '(').replace(/([.!?…,:;])\s*(?:\.\s*)+/g, '$1 ').replace(/,\s*,/g, ',').trim()
}

/** Quelltext mit vielen Sonderzeichen ist gesprochen nicht verständlich. */
export const isCode = (s: string) => (s.match(/[\\{}[\]<>^$+*=_|]/g)?.length ?? 0) > Math.max(3, s.length * 0.045)
/** Kurze Prüfsumme, mit der die App jeden Absatz seiner Aufnahme zuordnet. */
export function mark(s: string): string {
  let h = 0x811c9dc5
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 0x01000193)
  return (h >>> 0).toString(36)
}
