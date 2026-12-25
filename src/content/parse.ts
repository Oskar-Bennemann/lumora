/** Parser für das Lumora-Lektionsformat (Markdown mit Lernbausteinen). Beschreibung: docs/CONTENT_FORMAT.md */
import type { LessonMeta, SubjectId } from './types'

export type Answer =
  | { kind: 'zahl'; value: number; tol: number; unit: string }
  | { kind: 'wahl'; options: { text: string; correct: boolean }[]; multi: boolean }
  | { kind: 'text'; accepted: string[] }
  | { kind: 'offen' }

export interface Task {
  title: string
  level: 1 | 2 | 3
  /** Bewertungseinheiten, nur in Prüfungen. */
  points: number
  question: Block[]
  answer: Answer
  hint: Block[]
  solution: Block[]
  mistake: Block[]
}
export type CalloutKind = 'merke' | 'formel' | 'fehler' | 'alltag' | 'info' | 'vertiefung' | 'beispiel'
export type Block =
  | { t: 'h'; text: string }
  | { t: 'p'; text: string }
  | { t: 'list'; ordered: boolean; items: string[] }
  | { t: 'table'; head: string[]; rows: string[][] }
  | { t: 'math'; tex: string }
  | { t: 'quote'; text: string }
  | { t: 'code'; code: string }
  | { t: 'text'; title: string; lines: string[] }
  | { t: 'call'; kind: CalloutKind; title: string; body: Block[] }
  | { t: 'terms'; items: { term: string; def: string }[] }
  | { t: 'vis'; id: string; params: Record<string, string> }
  | { t: 'audio'; src: string; title: string }
  | { t: 'details'; title: string; body: Block[] }
  | { t: 'task'; task: Task }

export interface Section { title: string; id: string; blocks: Block[] }
export interface Lesson { meta: LessonMeta; sections: Section[] }

const CALLS = ['merke', 'formel', 'fehler', 'alltag', 'info', 'vertiefung', 'beispiel']
export const slug = (s: string) =>
  s.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

export function parseMeta(src: string): { meta: LessonMeta; body: string } {
  const m = /^---\n([\s\S]*?)\n---\n?/.exec(src)
  if (!m) throw new Error('Kopfbereich fehlt')
  const f: Record<string, string> = {}
  for (const l of m[1].split('\n')) {
    const i = l.indexOf(':')
    if (i > 0) f[l.slice(0, i).trim()] = l.slice(i + 1).trim()
  }
  const csv = (s?: string) => (s ?? '').split(',').map((x) => x.trim()).filter(Boolean)
  return {
    meta: {
      id: f.id, subject: f.fach as SubjectId, title: f.titel, summary: f.kurz ?? '', minutes: Number(f.minuten ?? 20),
      tags: csv(f.tags), sources: csv(f.quellen), blf: (f.blf || undefined) as LessonMeta['blf'],
      order: Number(f.folge ?? 100), lehrplan: f.lehrplan ?? '', checked: f.geprueft || undefined, interactive: /^::vis /m.test(src),
    },
    body: src.slice(m[0].length),
  }
}

const cells = (l: string) => {
  // Senkrechte Striche innerhalb von $…$ trennen keine Zellen.
  const out: string[] = []
  let cur = '', math = false
  for (const c of l.trim().replace(/^\|/, '').replace(/\|$/, '')) {
    if (c === '$') math = !math
    if (c === '|' && !math) { out.push(cur.trim()); cur = '' } else cur += c
  }
  return [...out, cur.trim()]
}

function parseTask(arg: string, lines: string[]): Task {
  const [title, lvl, be] = arg.split('|').map((s) => s.trim())
  const parts: Record<string, string[]> = { frage: [] }
  let cur = 'frage'
  let answer: Answer = { kind: 'offen' }
  for (const l of lines) {
    const m = /^@(\w+)\s*(.*)$/.exec(l)
    if (!m) { parts[cur].push(l); continue }
    const [, key, rest] = m
    if (key === 'zahl') {
      const [v, tol, ...unit] = rest.split(/\s+/)
      answer = { kind: 'zahl', value: Number(v), tol: Number(tol ?? 0), unit: unit.join(' ') }
    } else if (key === 'text') {
      answer = { kind: 'text', accepted: rest.split('|').map((s) => s.trim()) }
    } else { cur = key; parts[cur] = rest ? [rest] : [] }
  }
  if (parts.wahl) {
    const options = parts.wahl.flatMap((l) => {
      const o = /^([([])([ x])[)\]]\s+(.*)$/.exec(l.trim())
      return o ? [{ text: o[3], correct: o[2] === 'x', multi: o[1] === '[' }] : []
    })
    answer = { kind: 'wahl', multi: options.some((o) => o.multi), options: options.map(({ text, correct }) => ({ text, correct })) }
  }
  const b = (k: string) => parseBlocks(parts[k] ?? [])
  return { title, level: (Number(lvl) || 1) as 1 | 2 | 3, points: Number(be) || 0, question: b('frage'), answer, hint: b('hilfe'), solution: b('loesung'), mistake: b('fehler') }
}

/** Auszeichnungen im Fließtext: Formel, fett, kursiv, Code, Link. */
export const INLINE = /(\$[^$]+\$|\*\*\*[^*]+\*\*\*|\*\*\*[^*]+\*\*[^*]+(?:\*\*[^*]+\*\*[^*]*)*\*(?!\*)|\*\*[^*]+(?:\*[^*]+\*[^*]*)*\*\*|\*(?![\s*])[^*]+(?:\*\*[^*]+\*\*[^*]*)*\*(?!\*)|`[^`]+`|\[[^\]]+\]\([^)\s]+\))/g
export function parseBlocks(lines: string[]): Block[] {
  const out: Block[] = []
  let i = 0
  const special = /^(:::|::|## |- |\d+\. |\||> |\$\$|```)/
  while (i < lines.length) {
    const l = lines[i]
    if (!l.trim()) { i++; continue }
    let m: RegExpExecArray | null
    if ((m = /^:::(\w+)\s*(.*)$/.exec(l))) {
      const body: string[] = []
      i++
      while (i < lines.length && lines[i].trim() !== ':::') body.push(lines[i++])
      if (i >= lines.length) throw new Error(`Baustein „${m[1]}“ nicht geschlossen: ${m[2]}`)
      i++
      const [, kind, arg] = m
      if (kind === 'aufgabe') out.push({ t: 'task', task: parseTask(arg, body) })
      else if (kind === 'begriffe') out.push({ t: 'terms', items: body.filter((x) => x.includes('::')).map((x) => { const [term, ...d] = x.split('::'); return { term: term.trim(), def: d.join('::').trim() } }) })
      else if (kind === 'text') out.push({ t: 'text', title: arg, lines: body })
      else if (kind === 'aufklappen') out.push({ t: 'details', title: arg, body: parseBlocks(body) })
      else if (CALLS.includes(kind)) out.push({ t: 'call', kind: kind as CalloutKind, title: arg, body: parseBlocks(body) })
      else throw new Error(`Unbekannter Baustein: ${kind}`)
    } else if ((m = /^::(vis|audio)\s+(\S+)\s*(.*)$/.exec(l))) {
      i++
      if (m[1] === 'audio') out.push({ t: 'audio', src: m[2], title: m[3] })
      else out.push({ t: 'vis', id: m[2], params: Object.fromEntries(m[3].split(/\s+/).filter(Boolean).map((p) => p.split('='))) })
    } else if (l.startsWith('## ')) { out.push({ t: 'h', text: l.slice(3) }); i++ }
    else if (l.startsWith('```')) {
      const c: string[] = []
      i++
      while (i < lines.length && !lines[i].startsWith('```')) c.push(lines[i++])
      i++
      out.push({ t: 'code', code: c.join('\n') })
    } else if (l.startsWith('$$')) {
      let tex = l.slice(2)
      while (!tex.trimEnd().endsWith('$$') && ++i < lines.length) tex += '\n' + lines[i]
      i++
      out.push({ t: 'math', tex: tex.trim().replace(/\$\$$/, '') })
    } else if (/^(- |\d+\. )/.test(l)) {
      const ordered = /^\d/.test(l)
      const items: string[] = []
      while (i < lines.length && (ordered ? /^\d+\. / : /^- /).test(lines[i])) {
        let it = lines[i++].replace(/^(- |\d+\. )/, '')
        while (i < lines.length && /^ {2,}\S/.test(lines[i])) it += ' ' + lines[i++].trim()
        items.push(it)
      }
      out.push({ t: 'list', ordered, items })
    } else if (l.startsWith('|')) {
      const rows: string[][] = []
      while (i < lines.length && lines[i].startsWith('|')) { if (!/^\|[\s:|-]+\|$/.test(lines[i])) rows.push(cells(lines[i])); i++ }
      out.push({ t: 'table', head: rows[0], rows: rows.slice(1) })
    } else if (l.startsWith('> ')) {
      const q: string[] = []
      while (i < lines.length && lines[i].startsWith('>')) q.push(lines[i++].replace(/^> ?/, ''))
      out.push({ t: 'quote', text: q.join('\n') })
    } else {
      const p = [l]
      i++
      while (i < lines.length && lines[i].trim() && !special.test(lines[i])) p.push(lines[i++])
      out.push({ t: 'p', text: p.join(' ') })
    }
  }
  return out
}

export function parseLesson(src: string): Lesson {
  const { meta, body } = parseMeta(src)
  const sections: { title: string; lines: string[] }[] = []
  let fence = false
  for (const l of body.split('\n')) {
    if (l.startsWith('```')) fence = !fence
    if (!fence && l.startsWith('# ')) sections.push({ title: l.slice(2).trim(), lines: [] })
    else if (sections.length) sections[sections.length - 1].lines.push(l)
    else if (l.trim()) throw new Error('Text vor dem ersten Abschnitt')
  }
  return { meta, sections: sections.map((s) => ({ title: s.title, id: slug(s.title), blocks: parseBlocks(s.lines) })) }
}

export function plainText(b: Block): string {
  switch (b.t) {
    case 'h': case 'p': case 'quote': return b.text
    case 'list': return b.items.join(' ')
    case 'table': return [b.head, ...b.rows].flat().join(' ')
    case 'call': case 'details': return b.title + ' ' + b.body.map(plainText).join(' ')
    case 'terms': return b.items.map((x) => x.term + ' ' + x.def).join(' ')
    case 'text': return b.title + ' ' + b.lines.join(' ')
    case 'task': return b.task.title + ' ' + b.task.question.map(plainText).join(' ')
    default: return ''
  }
}

/** Zahlenvergleich mit deutscher Schreibweise (Komma, Leerzeichen als Tausendertrennung, · 10^n). */
export function parseNumber(s: string): number {
  let t = s.trim().replace(/[−–]/g, '-').replace(/\s/g, '')
  const frac = /^(-?\d+)\/(\d+)$/.exec(t)
  if (frac) return Number(frac[1]) / Number(frac[2])
  t = t.replace(/[·*x×]10\^?\(?(-?\d+)\)?$/, 'e$1')
  // 1.234,5 und 12.500 sind Tausenderpunkte, 9.81 bleibt ein Dezimalpunkt.
  if (t.includes(',') || /^-?[1-9]\d{0,2}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, '').replace(',', '.')
  return t === '' ? NaN : Number(t)
}
export function checkAnswer(a: Answer, given: string | number[]): boolean {
  if (a.kind === 'zahl') {
    const g = given as string, near = (x: number) => Math.abs(x - a.value) <= a.tol + 1e-9
    // „3.125“ ist mehrdeutig (Tausender- oder Dezimalpunkt): beide Lesarten gelten.
    return near(parseNumber(g)) || (/^\s*[-−]?\d{1,3}\.\d{3}\s*$/.test(g) && near(Number(g.replace('−', '-'))))
  }
  if (a.kind === 'text') {
    const n = (s: string) => s.toLowerCase().replace(/[\s.,;!?„“"']+/g, '')
    return a.accepted.some((x) => n(x) === n(given as string))
  }
  if (a.kind === 'wahl') return a.options.every((o, i) => o.correct === (given as number[]).includes(i))
  return false
}
