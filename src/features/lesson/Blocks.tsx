import { Fragment, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import katex from 'katex'
import { INLINE, slug, type Block, type Task } from '../../content/parse'
import { Icon } from '../../design-system/Icon'
import { get, remove, set, useStore } from '../../storage/store'
import { Visual } from '../../visualizations'
import { TaskCard } from './TaskCard'

/** Abgesetzte Formel: verkleinert sich auf schmalen Bildschirmen bis auf 72 %, danach lässt sie sich seitlich schieben. */
function BlockTex({ html, tex }: { html: string; tex: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const el = ref.current!
    let w = 0
    const fit = () => {
      if (!el.clientWidth || el.clientWidth === w) return
      w = el.clientWidth; el.style.fontSize = ''
      if (el.scrollWidth > w) el.style.fontSize = Math.max(0.72, (w / el.scrollWidth) * 0.985) + 'em'
      el.tabIndex = el.scrollWidth > w ? 0 : -1
    }
    fit(); void document.fonts?.ready.then(() => { w = 0; fit() })
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    return () => ro.disconnect()
  }, [html])
  return <div ref={ref} className="math" data-tex={tex} dangerouslySetInnerHTML={{ __html: html }} />
}
/** Zahl und Einheit bleiben am Zeilenende zusammen. */
const UNIT = /(\d) (?=(?:[kcmdµnMGTh]?(?:m|g|s|l|N|J|W|V|A|Hz|Pa|mol|bar|Wh|eV)[²³]?|km\/h|m\/s²?|h|min|t|ha|%|€|°C|K|AE|Mio\.|Mrd\.|BE)(?![\p{L}\d]))/gu
/** Lange Strukturformeln im Text dürfen nach einem Bindungsstrich umbrechen. */
const breakable = (tex: string) => (tex.length > 40 && /^\\mathrm\{(?:[^{}]|\{[^{}]*\})*\}$/.test(tex) ? tex.replace(/\{-\}/g, '{-}}\\allowbreak \\mathrm{') : tex)
export function Tex({ tex, block }: { tex: string; block?: boolean }) {
  const html = useMemo(() => katex.renderToString(block ? tex : breakable(tex), { displayMode: block, throwOnError: false, output: 'htmlAndMathml' }), [tex, block])
  return block ? <BlockTex html={html} tex={tex} /> : <span data-tex={tex} dangerouslySetInnerHTML={{ __html: html }} />
}
export function Inline({ s }: { s: string }): ReactNode {
  return s.split(INLINE).map((p, i) => {
    if (i % 2 === 0) return p.replace(UNIT, '$1\u00a0')
    if (p[0] === '$') return <Tex key={i} tex={p.slice(1, -1)} />
    if (p.startsWith('**') && p[2] !== '*') return <strong key={i}><Inline s={p.slice(2, -2)} /></strong>
    if (p[0] === '*') return <em key={i}><Inline s={p.slice(1, -1)} /></em>
    if (p[0] === '`') return <code key={i}>{p.slice(1, -1)}</code>
    const m = /^\[([^\]]+)\]\((.+)\)$/.exec(p)!
    return m[2].startsWith('#') ? <a key={i} href={m[2]}>{m[1]}</a> : <a key={i} href={m[2]} target="_blank" rel="noreferrer">{m[1]}</a>
  })
}
export function hash(s: string) {
  let h = 5381
  for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0
  return h.toString(36)
}
const CALL = { merke: ['bookmark', 'Merksatz'], formel: ['bookmark', 'Formel'], fehler: ['alert', 'Typischer Fehler'], alltag: ['bulb', 'Aus dem Alltag'], info: ['book', 'Hintergrund'], vertiefung: ['book', 'Freiwillige Vertiefung'], beispiel: ['pen', 'Beispiel'] } as const

interface Ctx { lesson: string; marking?: boolean; tasks?: Map<Task, number> }

function Markable({ ctx, id, children, as: As = 'p' }: { ctx: Ctx; id: string; children: ReactNode; as?: 'p' | 'li' }) {
  const key = `mark:${ctx.lesson}/${hash(id)}`
  const on = get(key) !== undefined
  const inner = on ? <span className="marked">{children}</span> : children
  if (!ctx.marking) return <As>{inner}</As>
  const flip = () => (on ? remove(key) : set(key, { text: id }))
  return <As data-mark role="button" tabIndex={0} aria-pressed={on} onClick={flip} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip() } }}>{inner}</As>
}
/** Text mit Zeilennummern. Auf schmalen Bildschirmen fließen Prosazeilen zusammen, die Nummern stehen dann im Text. Verse behalten ihre Umbrüche. */
function SourceText({ title, lines }: { title: string; lines: string[] }) {
  const lens = lines.filter((l) => l.trim()).map((l) => l.length).sort((a, b) => a - b), usual = lens[Math.floor(lens.length * 0.7)] ?? 0, prose = usual > 58
  let n = 0
  return (
    <div className={'src-text' + (prose ? ' flow' : '')}>{title && <h4>{title}</h4>}{lines.map((l, j) => {
      const full = l.trim(), next = lines[j + 1]?.trim(), num = full && (++n % 5 === 0 || n === 1)
      // Gewollter Umbruch: Satzende in einer kurzen Zeile oder vor wörtlicher Rede. Sonst läuft der Absatz weiter.
      const hard = !full || !next || (/[.!?:…][“"”’'*]*$/.test(full) && (l.length < usual * 0.75 || /^[„“"–]/.test(next)))
      return <div key={j} className={hard ? 'hard' : undefined}><i aria-hidden>{num ? n : ''}</i><span>{full ? <Inline s={l.trimEnd()} /> : '\u00a0'} </span></div>
    })}</div>
  )
}
/** Wortreiche Tabellen mit mindestens drei Spalten werden auf schmalen Bildschirmen zu untereinanderstehenden Einträgen. */
function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  const plain = (s: string) => s.replace(/\\[a-z]+|[*${}\\]/g, '').length
  const stack = head.length > 2 && !!head[0] && Math.max(...rows.map((r) => r.reduce((n, c) => n + plain(c), 0))) > 42
  const ref = useRef<HTMLDivElement>(null), [wide, setWide] = useState(false)
  useLayoutEffect(() => {
    const el = ref.current!, ro = new ResizeObserver(() => setWide(el.scrollWidth > el.clientWidth + 1))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return (
    <div ref={ref} {...(wide ? { tabIndex: 0, role: 'region', 'aria-label': 'Tabelle, seitlich verschiebbar' } : {})} className={'scroll tab' + (stack ? ' stack' : '')}><table>
      <thead><tr>{head.map((c, j) => <th key={j}><Inline s={c} /></th>)}</tr></thead>
      <tbody>{rows.map((r, j) => <tr key={j}>{r.map((c, k) => <td key={k}>{stack && k > 0 && c && <span className="lab" aria-hidden><Inline s={head[k]} /></span>}<Inline s={c} /></td>)}</tr>)}</tbody>
    </table></div>
  )
}
function Audio({ src, title }: { src: string; title: string }) {
  const [err, setErr] = useState(false)
  return (
    <div className="card stack"><b className="row"><Icon n="play" size={18} />{title}</b>
      <audio controls preload="none" src={`./media/${src}`} style={{ width: '100%' }} onError={() => setErr(true)} aria-label={title} />
      {err && <p className="notice bad">Der Hörtext ist offline noch nicht gespeichert. Öffne ihn einmal mit Internetverbindung oder lade alle Hörtexte in den Einstellungen.</p>}
    </div>
  )
}
export function Blocks({ blocks, ctx }: { blocks: Block[]; ctx: Ctx }) {
  useStore()
  return blocks.map((b, i) => {
    switch (b.t) {
      case 'h': return <h3 key={i}><Inline s={b.text} /></h3>
      case 'p': return <Markable key={i} ctx={ctx} id={b.text}><Inline s={b.text} /></Markable>
      case 'list': {
        const L = b.ordered ? 'ol' : 'ul'
        return <L key={i}>{b.items.map((x, j) => <Markable key={j} as="li" ctx={ctx} id={x}><Inline s={x} /></Markable>)}</L>
      }
      case 'table': return <Table key={i} head={b.head} rows={b.rows} />
      case 'math': return <Tex key={i} tex={b.tex} block />
      case 'quote': return <blockquote key={i}><Inline s={b.text} /></blockquote>
      case 'code': return <pre key={i}>{b.code}</pre>
      case 'terms': return <dl key={i} className="terms">{b.items.map((t) => <div key={t.term}><dt><Inline s={t.term} /></dt><dd><Inline s={t.def} /></dd></div>)}</dl>
      case 'text': return <SourceText key={i} title={b.title} lines={b.lines} />
      case 'details': return <details key={i} className="fold"><summary>{b.title}</summary><div className="stack"><Blocks blocks={b.body} ctx={ctx} /></div></details>
      case 'vis': return <Visual key={i} id={b.id} params={b.params} />
      case 'audio': return <Audio key={i} src={b.src} title={b.title} />
      case 'task': {
        const n = ctx.tasks?.get(b.task) ?? 1
        return <TaskCard key={i} task={b.task} id={`${ctx.lesson}/${slug(b.task.title)}`} n={n} />
      }
      case 'call': {
        const [icon, label] = CALL[b.kind]
        const savable = b.kind === 'merke' || b.kind === 'formel'
        const key = `merk:${ctx.lesson}/${hash(b.title + JSON.stringify(b.body))}`
        const on = savable && get(key) !== undefined
        return (
          <aside key={i} className={'call ' + b.kind}>
            <header>{!savable && <Icon n={icon} size={19} />}<span className="grow">{b.title || label}</span>
              {savable && <button className="iconbtn" style={{ margin: '-10px -10px -10px 0' }} aria-pressed={on} aria-label={on ? 'Aus Merksätzen entfernen' : 'Merksatz speichern'} onClick={() => (on ? remove(key) : set(key, { title: b.title || label, blocks: b.body, lesson: ctx.lesson }))}><Icon n="bookmark" size={20} fill={on} /></button>}
            </header>
            <Blocks blocks={b.body} ctx={{ lesson: ctx.lesson }} />
          </aside>
        )
      }
      default: return <Fragment key={i} />
    }
  })
}
