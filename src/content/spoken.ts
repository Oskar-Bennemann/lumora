import { INLINE } from './parse'

const NAMES: Record<string, string> = { alpha: 'Alpha', beta: 'Beta', gamma: 'Gamma', delta: 'Delta', Delta: 'Delta', varepsilon: 'Epsilon', epsilon: 'Epsilon', lambda: 'Lambda', mu: 'My', pi: 'Pi', rho: 'Rho', sigma: 'Sigma', tau: 'Tau', phi: 'Phi', varphi: 'Phi', omega: 'Omega', Omega: 'Omega', cdot: 'mal', times: 'mal', cdots: 'und so weiter', dots: 'und so weiter', ldots: 'und so weiter', pm: 'plus minus', leq: 'kleiner gleich', le: 'kleiner gleich', geq: 'größer gleich', ge: 'größer gleich', lt: 'kleiner als', gt: 'größer als', neq: 'ungleich', ne: 'ungleich', approx: 'ungefähr', infty: 'unendlich', circ: 'Grad', in: 'Element von', notin: 'nicht Element von', cup: 'vereinigt mit', cap: 'geschnitten mit', rightarrow: 'nach', to: 'nach', longrightarrow: 'reagiert zu', Rightarrow: 'daraus folgt', sin: 'Sinus', cos: 'Kosinus', tan: 'Tangens', log: 'Logarithmus', lg: 'Logarithmus', ln: 'natürlicher Logarithmus', perp: 'senkrecht zu', parallel: 'parallel zu', varnothing: 'leere Menge', emptyset: 'leere Menge', setminus: 'ohne', sim: 'proportional zu', degree: 'Grad' }
const G = '\\{((?:[^{}]|\\{[^{}]*\\})*)\\}'

/** Formel in Worten, für Vorleseprogramme in Schaltflächen. Dort wird MathML nicht zuverlässig gelesen. */
export function spokenTex(tex: string): string {
  let s = tex.replace(/\{,\}/g, ',').replace(/\{-\}/g, ' Bindung ').replace(/\{=\}/g, ' Doppelbindung ').replace(/\\sqrt\s*(\w)/g, '\\sqrt{$1}').replace(/\\frac(\d)(\w)/g, '\\frac{$1}{$2}').replace(/\\[,;:! ]|~|\\q?quad/g, ' ').replace(/\\(?:left|right|displaystyle|bigl?|bigr?)(?![a-zA-Z])/g, '')
  for (let i = 0, prev = ''; i < 8 && prev !== s; i++) {
    prev = s
    s = s.replace(new RegExp(`\\\\[dt]?frac\\s*${G}\\s*${G}`, 'g'), ' Bruch $1 durch $2 Ende Bruch ')
      .replace(new RegExp(`\\\\sqrt\\[([^\\]]+)\\]\\s*${G}`, 'g'), ' $1. Wurzel aus $2 Ende Wurzel ').replace(new RegExp(`\\\\sqrt\\s*${G}`, 'g'), ' Wurzel aus $1 Ende Wurzel ')
      .replace(new RegExp(`\\\\overline\\s*${G}`, 'g'), ' $1 quer ').replace(new RegExp(`\\\\(?:mathrm|text|mathbf|mathbb|operatorname|vec)\\s*${G}`, 'g'), ' $1 ')
      .replace(/\^\{?\\circ\}?/g, ' Grad ').replace(/\^\{?\\prime\}?|'/g, ' Strich ')
      .replace(new RegExp(`\\^${G}`, 'g'), ' hoch $1 ').replace(new RegExp(`_${G}`, 'g'), ' $1 ')
  }
  return s.replace(/\^(\\[a-zA-Z]+|.)/g, ' hoch $1 ').replace(/_(.)/g, ' $1 ').replace(/\\([a-zA-Z]+)/g, (_, n: string) => ` ${NAMES[n] ?? n} `)
    .replace(/[\\{}]/g, ' ').replace(/=/g, ' gleich ').replace(/\+/g, ' plus ').replace(/-/g, ' minus ').replace(/</g, ' kleiner als ').replace(/>/g, ' größer als ')
    .replace(/ +\| +/g, '; ').replace(/\s+/g, ' ').replace(/ (?=[),;])|(?<=\() /g, '').trim()
}
/** Fließtext mit Auszeichnung in reinem, vorlesbarem Text. */
export const spoken = (s: string): string => s.split(INLINE).map((p, i) => {
  if (i % 2 === 0) return p
  if (p[0] === '$') return spokenTex(p.slice(1, -1))
  const link = /^\[([^\]]+)\]\(/.exec(p)
  return link ? link[1] : p[0] === '`' ? p.slice(1, -1) : spoken(p.replace(/^(\*\*|\*)([\s\S]*)\1$/, '$2'))
}).join('').trim()
