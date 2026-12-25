import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { createHash } from 'node:crypto'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'
import { parseMeta } from './src/content/parse.ts'

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n)
    return statSync(p).isDirectory() ? walk(p) : [p]
  })
}

/** Erzeugt sw.js mit einer Liste aller Build-Dateien, damit die App offline vollständig funktioniert. */
function serviceWorker(): Plugin {
  return {
    name: 'lumora-sw',
    apply: 'build',
    enforce: 'post',
    generateBundle(_, bundle) {
      const built = Object.keys(bundle).filter((f) => !/\.(ttf|woff)$/.test(f))
      const pub = walk('public').map((p) => relative('public', p).replaceAll('\\', '/'))
      const info = erklaertInfo()
      const media = pub.filter((f) => f.startsWith('media/')).map((f) => { const m = /^media\/erklaert\/(.+)\.mp3$/.exec(f); return m ? `${f}?v=${info[m[1]]?.v}` : f })
      const shell = [...new Set(['./', 'index.html', ...built, ...pub.filter((f) => !f.startsWith('media/'))])]
      const h = createHash('sha256')
      for (const [name, chunk] of Object.entries(bundle)) h.update(name).update(chunk.type === 'chunk' ? chunk.code : chunk.source)
      for (const f of pub) h.update(f).update(readFileSync(join('public', f)))
      const source = readFileSync('src/app/sw.template.js', 'utf8')
        .replace('__VERSION__', h.digest('hex').slice(0, 12))
        .replace('__SHELL__', JSON.stringify(shell))
        .replace('__MEDIA__', JSON.stringify(media))
      this.emitFile({ type: 'asset', fileName: 'sw.js', source })
    },
  }
}

/** Stellt die Kopfdaten aller Lektionen als kleines Modul bereit, ohne die Texte zu laden. */
function lessonMeta(): Plugin {
  const id = '\0virtual:lesson-meta'
  const dir = 'src/content/lessons'
  return {
    name: 'lumora-lesson-meta',
    resolveId: (s) => (s === 'virtual:lesson-meta' ? id : undefined),
    load(s) {
      if (s !== id) return
      const metas = walk(dir).filter((f) => f.endsWith('.md')).map((f) => {
        this.addWatchFile(join(process.cwd(), f))
        return parseMeta(readFileSync(f, 'utf8')).meta
      })
      return `export default ${JSON.stringify(metas)}`
    },
  }
}

/** Prüfsumme, Länge und Absatzzeiten der gesprochenen Erklärungen (von scripts/erklaert.py geschrieben). */
const erklaertInfo = () => Object.fromEntries(readdirSync('src/content/erklaert').filter((f) => f.endsWith('.json')).map((f) => [f.slice(0, -5), JSON.parse(readFileSync('src/content/erklaert/' + f, 'utf8')) as { v: string }]))
function erklaert(): Plugin {
  const id = '\0virtual:erklaert'
  return { name: 'lumora-erklaert', resolveId: (s) => (s === 'virtual:erklaert' ? id : undefined), load: (s) => (s === id ? `export default ${JSON.stringify(erklaertInfo())}` : undefined) }
}

export default defineConfig({
  base: './',
  plugins: [react(), lessonMeta(), erklaert(), serviceWorker()],
  build: { target: 'safari16', chunkSizeWarningLimit: 900 },
  test: { environment: 'node', include: ['tests/**/*.test.ts'] },
} as Parameters<typeof defineConfig>[0])
