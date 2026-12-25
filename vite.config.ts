import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { createHash } from 'node:crypto'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'
import { parseMeta } from './src/content/parse.ts'
import { mark } from './src/features/speech/text.ts'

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
      const info: Record<string, ReturnType<typeof aufnahmen>> = { erklaert: aufnahmen('erklaert'), vorlesen: aufnahmen('vorlesen') }
      const media = pub.filter((f) => f.startsWith('media/')).map((f) => { const m = /^media\/(erklaert|vorlesen)\/(.+)\.mp3$/.exec(f); return m ? `${f}?v=${info[m[1]][m[2]]?.v}` : f })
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

/** Prüfsumme, Länge und Absatzzeiten der Aufnahmen (von scripts/sprache.py geschrieben). */
const aufnahmen = (art: string) => Object.fromEntries(readdirSync('src/content/' + art).filter((f) => f.endsWith('.json')).map((f) => [f.slice(0, -5), JSON.parse(readFileSync(`src/content/${art}/${f}`, 'utf8')) as { v: string; sec: number; at: number[] }]))
function ton(): Plugin {
  return {
    name: 'lumora-ton',
    resolveId: (s) => (/^virtual:(erklaert|vorlesen)/.test(s) ? '\0' + s : undefined),
    load(s) {
      if (s === '\0virtual:erklaert') return `export default ${JSON.stringify(aufnahmen('erklaert'))}`
      if (s === '\0virtual:vorlesen') return `export default {${Object.entries(aufnahmen('vorlesen')).map(([id, { v, sec }]) => `${JSON.stringify(id)}:{v:${JSON.stringify(v)},sec:${sec},load:()=>import(${JSON.stringify('virtual:vorlesen/' + id)})}`).join(',')}}`
      const id = /^\0virtual:vorlesen\/(.+)$/.exec(s)?.[1]
      if (!id) return
      const h = readFileSync(`src/content/vorlesen/${id}.txt`, 'utf8').split('\n').filter(Boolean).map((x) => mark(x.slice(x.indexOf('\t') + 1)))
      return `export const at=${JSON.stringify(aufnahmen('vorlesen')[id].at)},h=${JSON.stringify(h)}`
    },
  }
}

export default defineConfig({
  base: './',
  plugins: [react(), lessonMeta(), ton(), serviceWorker()],
  build: { target: 'safari16', chunkSizeWarningLimit: 900 },
  test: { environment: 'node', include: ['tests/**/*.test.ts'] },
} as Parameters<typeof defineConfig>[0])
