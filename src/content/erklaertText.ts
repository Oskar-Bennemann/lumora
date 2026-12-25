export interface Part { title: string; paras: string[] }
/** Zerlegt einen Erklärtext in Kapitel mit gesprochenen Absätzen (ohne Regiezeichen). Regeln: docs/ERKLAERTEXTE.md */
export function parseErklaert(src: string): Part[] {
  const parts: Part[] = []
  for (const block of src.trim().split(/\n\s*\n/)) {
    let buf: string[] = []
    const flush = () => { if (buf.length) { parts.at(-1)?.paras.push(buf.join(' ').replace(/\[\/?en\]/g, '')); buf = [] } }
    for (const raw of block.split('\n')) {
      const l = raw.trim()
      if (l.startsWith('## ')) { flush(); parts.push({ title: l.slice(3), paras: [] }) } else if (l === '[pause]') flush()
      else if (l) buf.push(l)
    }
    flush()
  }
  return parts
}
/** Fürs Mitlesen: buchstabierte Abkürzungen („D-N-A“) in der üblichen Schreibweise. */
export const shown = (s: string) => s.replace(/C-O-zwei/g, 'CO₂').replace(/La-Tech/g, 'LaTeX').replace(/(?<![\p{L}-])(?:p-H|[A-ZÄÖÜ](?:-[A-ZÄÖÜ])+)(?![\p{Ll}])/gu, (m) => m.replaceAll('-', ''))
