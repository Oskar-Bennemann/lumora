/** Erzeugt docs/CURRICULUM_MATRIX.md und docs/SOURCES.md aus den Daten der App. Aufruf: npm run docs */
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { createServer } from 'vite'
const v = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' })
const { subjects } = await v.ssrLoadModule('/src/content/curriculum/index.ts'), { SOURCES } = await v.ssrLoadModule('/src/content/sources.ts'), { parseLesson } = await v.ssrLoadModule('/src/content/parse.ts')
const read = (d) => readdirSync(d, { recursive: true }).map(String).filter((f) => f.endsWith('.md')).map((f) => parseLesson(readFileSync(`${d}/${f}`, 'utf8')))
const lessons = read('src/content/lessons'), exams = read('src/content/exams'), by = new Map(lessons.map((l) => [l.meta.id, l]))
await v.close()
const tasks = (l) => l.sections.flatMap((s) => s.blocks).filter((b) => b.t === 'task').length
const status = (t) => {
  const ls = (t.lessons ?? []).map((i) => by.get(i)).filter(Boolean)
  if (!ls.length || ls.length < t.lessons.length) return 'Recherchiert'
  const inter = ls.some((l) => l.meta.interactive), chk = ls.every((l) => l.meta.checked)
  return chk ? (inter ? 'Vollständig abgeschlossen' : 'Fachlich überprüft, getestet') : inter ? 'Interaktiv umgesetzt, Gegenprüfung offen' : 'Inhalt erstellt, Gegenprüfung offen'
}
const BIND = { pflicht: 'verbindlich', wahl: 'Wahlbereich', grundlage: 'Grundwissen, BLF-relevant' }
const cnt = {}
let m = '# Lehrplanmatrix Klasse 10, Gymnasium Sachsen, Schuljahr 2026/27\n\nAutomatisch erzeugt mit `npm run docs`. Grundlage sind die Originallehrpläne (siehe SOURCES.md), Inhalte in eigenen Worten zusammengefasst.\n\n## Bedeutung der Status\n\n- **Recherchiert:** Lehrplaninhalt erfasst, noch keine Lektion.\n- **Inhalt erstellt:** Lektion vorhanden, automatisch getestet, aber noch nicht unabhängig gegengelesen.\n- **Interaktiv umgesetzt:** zusätzlich mit Modell oder Simulation.\n- **Fachlich überprüft, getestet:** zweiter, unabhängiger Prüfdurchgang erledigt, kein Modell enthalten.\n- **Vollständig abgeschlossen:** Lektion, Modell, Gegenprüfung und automatische Tests vorhanden.\n\nDie Gegenprüfung war eine zweite KI-gestützte Durchsicht, keine Prüfung durch Lehrkräfte. „Abgeschlossen“ bezieht sich auf den Umfang der Lektion, nicht auf jede denkbare Vertiefung im Unterricht.\n'
for (const s of subjects) {
  const ls = lessons.filter((l) => l.meta.subject === s.id)
  m += `\n## ${s.name}\n\n${ls.length} Lektionen, ${ls.reduce((n, l) => n + tasks(l), 0)} Aufgaben. Quelle: ${SOURCES[s.source]?.title ?? s.source}\n`
  for (const a of s.areas) {
    m += `\n### ${a.title}${a.hours ? ` (${a.hours} Ustd.)` : ''}, ${BIND[a.binding]}\n\n${a.note ? a.note + '\n\n' : ''}| Thema | Lehrplaninhalt | Lektion | BLF | Status |\n|---|---|---|---|---|\n`
    for (const t of a.topics) { const st = status(t); cnt[st] = (cnt[st] ?? 0) + 1; m += `| ${t.title} | ${t.points.join('; ')} | ${(t.lessons ?? []).join(', ') || '–'} | ${[...new Set((t.lessons ?? []).map((i) => by.get(i)?.meta.blf).filter(Boolean))].join(', ') || '–'} | ${st} |\n` }
  }
}
m += `\n## Summe\n\n${Object.entries(cnt).map(([k, n]) => `- ${k}: ${n}`).join('\n')}\n- Lektionen: ${lessons.length}, Aufgaben in Lektionen: ${lessons.reduce((n, l) => n + tasks(l), 0)}, Probeprüfungen: ${exams.length}\n`
mkdirSync('docs', { recursive: true }); writeFileSync('docs/CURRICULUM_MATRIX.md', m)
let q = '# Quellen\n\nAutomatisch erzeugt mit `npm run docs`. In der App stehen die Quellen am Ende jeder Lektion und unter Einstellungen.\n\nDie Lehrpläne, die VwV zur BLF und die Terminübersicht wurden am 24.12.2026 im Original gelesen. Die Links zu Fachquellen und Software wurden eingetragen, konnten in der Entwicklungsumgebung aber wegen der Netzwerkfreigabe nicht aufgerufen werden. Alle Texte, Aufgaben und Hörtexte sind eigene Formulierungen. Zitiert wird nur aus gemeinfreien Werken.\n'
for (const k of [...new Set(Object.values(SOURCES).map((x) => x.kind))]) { q += `\n## ${k}\n\n`; for (const [id, x] of Object.entries(SOURCES)) if (x.kind === k) q += `- [${x.title}](${x.url}), ${x.org}${x.note ? `. ${x.note}` : ''}. Verwendet in ${[...lessons, ...exams].filter((l) => l.meta.sources.includes(id)).length} Texten.\n` }
writeFileSync('docs/SOURCES.md', q)
console.log(cnt, lessons.length, exams.length)
process.exit(0)
