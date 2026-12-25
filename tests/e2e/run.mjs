/**
 * Browsertest in Chromium mit iPhone- und iPad-Maßen. Voraussetzung: `npm run build`.
 * Aufruf: node tests/e2e/run.mjs [Verzeichnis] [Teil,Teil]   Teile: seiten, modelle, ablauf, pruefung, hoeren, offline
 */
import { readdirSync, readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { serve } from './server.mjs'
const { chromium } = createRequire(import.meta.url)('playwright')
const dist = process.argv[2] || 'dist', parts = (process.argv[3] || 'seiten,modelle,ablauf,pruefung,hoeren,offline').split(',')
const srv = await serve(dist)
const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] })
const fails = []; let count = 0
const ok = (c, m) => { count++; if (!c) { fails.push(m); console.log('FEHLER', m) } }
const VP = { iPhone: [390, 844], 'iPhone SE': [320, 568], 'iPhone quer': [844, 390], 'iPad hoch': [820, 1180], 'iPad quer': [1180, 820] }
async function ctx(vp, opt = {}) {
  const [width, height] = VP[vp]
  const c = await browser.newContext({ viewport: { width, height }, locale: 'de-DE', timezoneId: 'Europe/Berlin', hasTouch: true, isMobile: true, serviceWorkers: 'block', acceptDownloads: true, ...opt })
  const p = await c.newPage()
  p.on('pageerror', (e) => ok(false, `${vp} ${p.url()}: ${e.message}`))
  p.on('console', (m) => { if (m.type() === 'error') ok(false, `${vp} ${p.url()}: ${m.text()}`) })
  p.on('response', (r) => { if (r.status() >= 400) ok(false, `${r.status()} ${r.url()}`) })
  return p
}
const open = async (p, r) => { await p.goto(srv.url + '#/' + r); await p.waitForFunction(() => document.querySelector('main h1') && !/wird geladen/i.test(document.querySelector('main').innerText)) }
const fits = (p, l) => p.evaluate((w) => { if (document.documentElement.scrollWidth <= w) return ''; return [...document.querySelectorAll('main *')].filter((e) => e.getBoundingClientRect().right > w + 1 && !e.closest('.scroll,.math,pre,[style*="overflow"]')).slice(0, 3).map((e) => e.tagName + '.' + e.className + ' ' + e.textContent.slice(0, 40)).join(' | ') || 'Seite zu breit' }, p.viewportSize().width).then((x) => ok(!x, `${l}: ragt heraus: ${x}`))
const files = (d) => readdirSync(d, { recursive: true }).map(String).filter((f) => f.endsWith('.md')).map((f) => f.split('/').pop().replace('.md', '')).sort()
const LESSONS = files('src/content/lessons'), EXAMS = files('src/content/exams')
const VIS = [...readFileSync('src/visualizations/index.tsx', 'utf8').matchAll(/^ {2}(\w+): \{ title/gm)].map((m) => m[1])
const SUBJ = ['bio', 'che', 'phy', 'mat', 'deu', 'eng', 'lat', 'ges', 'geo', 'grw', 'inf', 'spo']

const T = {
  async seiten() {
    const routes = ['', 'faecher', ...SUBJ.map((s) => 'fach/' + s), 'blf', 'blf/deutsch', 'blf/englisch', 'blf/mathe', 'blf/mathe/training', 'kalender', 'ueben', 'ueben/karten', 'ueben/karten/che', 'ueben/karten/deu-faust', 'ueben/mix', 'hoeren', 'hoeren/bio-dna', 'suche', 'ich', 'modelle', 'einstellungen', 'quellen', ...LESSONS.map((l) => 'lektion/' + l)]
    await Promise.all(Object.keys(VP).flatMap((vp) => [0, 1].map(async (half) => {
      const p = await ctx(vp, { colorScheme: half ? 'dark' : 'light' })
      for (const [i, r] of routes.entries()) {
        if (i % 2 !== half) continue
        await open(p, r); await fits(p, `${vp} ${r || 'start'}`)
        if (r.startsWith('lektion/')) { const t = await p.evaluate(() => ({ e: document.querySelectorAll('.katex-error').length, raw: /(^|\s)(:::|@loesung|@wahl)|\\frac|\*\*\S/.test((() => { const c = document.querySelector('.prose').cloneNode(true); c.querySelectorAll('code,pre,annotation').forEach((x) => x.remove()); return c.textContent.replace(/\s+/g, ' ') })()) })); ok(!t.e, `${r}: fehlerhafte Formel`); ok(!t.raw, `${r}: unverarbeiteter Quelltext sichtbar`) }
      }
      await p.context().close()
    })))
  },
  async modelle() {
    await Promise.all(['iPhone', 'iPad quer'].flatMap((vp) => [0, 1].map(async (half) => {
      const p = await ctx(vp)
      for (const [i, id] of VIS.entries()) {
        if (i % 2 !== half) continue
        await open(p, 'modelle/' + id)
        await p.waitForSelector('.vis svg, .vis canvas, .vis button.btn')
        // Jeden Regler, Schalter und jede Auswahl einmal betätigen; die Anzeige muss sich ändern und darf keine NaN zeigen.
        const before = await p.locator('.vis').innerHTML()
        for (const s of await p.locator('.vis input[type=range]').all()) for (const k of ['Home', 'End', 'PageDown']) await s.press(k)
        for (const s of await p.locator('.vis select').all()) for (let n = await s.locator('option').count(), j = 0; j < n; j++) await s.selectOption({ index: j })
        for (const t of await p.locator('.vis .toggle').all()) await t.click()
        for (const b of await p.locator('.vis .seg button').all()) await b.click()
        for (const b of await p.locator('.vis .controls button.btn:enabled').all()) if (await b.isVisible() && await b.isEnabled()) await b.click()
        if (id === 'dreieck') { const b = await p.locator('.vis circle').last().boundingBox(); await p.mouse.move(b.x + 5, b.y + 5); await p.mouse.down(); await p.mouse.move(b.x - 40, b.y + 30, { steps: 4 }); await p.mouse.up() }
        const after = await p.locator('.vis').innerHTML()
        ok(before !== after, `${id}: reagiert nicht`); ok(!/NaN|Infinity|undefined/.test(after), `${id}: ungültiger Wert`)
        await p.getByLabel('Bildschirmfüllend anzeigen').click(); await fits(p, `${vp} ${id} groß`); await p.getByLabel('Verkleinern').click()
        await fits(p, `${vp} ${id}`)
      }
      await p.context().close()
    })))
  },
  async ablauf() {
    const p = await ctx('iPhone')
    await open(p, 'lektion/bio-dna')
    const card = (t) => p.locator('article.task', { hasText: t })
    const a = card('Basenanteile berechnen')
    await a.getByLabel('Deine Antwort').fill('41'); await a.getByText('Prüfen').click(); ok(await a.getByText('Noch nicht richtig').isVisible(), 'falsche Antwort wird erkannt')
    await a.getByRole('button', { name: 'Hinweis' }).click(); ok(await a.getByText('genauso oft vor wie Guanin').isVisible(), 'Hinweis erscheint')
    await a.getByLabel('Deine Antwort').fill('32,0'); await a.getByText('Prüfen').click(); ok(await a.getByText('Richtig.', { exact: true }).isVisible(), 'richtige Antwort wird erkannt')
    const w = card('Bestandteile'); for (const t of ['eine Phosphatgruppe', 'Desoxyribose', 'eine Base']) await w.locator('.opt', { hasText: t }).click()
    await w.getByText('Prüfen').click(); ok(await w.getByText('Richtig.', { exact: true }).isVisible(), 'Mehrfachauswahl wird erkannt')
    const o = card('Bau und Funktion'); await o.getByLabel('Deine Antwort').fill('Meine Lösung'); await o.getByText('Lösungsweg zeigen').click(); await o.getByRole('button', { name: 'Teilweise' }).click()
    await p.getByLabel('Favorit').click(); await p.getByLabel('Merksatz speichern').first().click()
    await p.getByLabel('Absätze markieren').click(); await p.locator('[data-mark]').first().click(); await p.getByRole('button', { name: 'Fertig', exact: true }).click()
    await p.locator('#note').fill('Notiz mit Ümläuten'); await p.waitForTimeout(800)
    await p.getByText('Lektion abschließen').click(); await p.waitForTimeout(300)
    await p.reload(); await p.waitForSelector('.prose')
    ok(await p.locator('#note').inputValue() === 'Notiz mit Ümläuten', 'Notiz bleibt nach Neuladen'); ok(await p.locator('.marked').count() === 1, 'Markierung bleibt'); ok(await p.getByText('Abgeschlossen').isVisible(), 'Abschluss bleibt')
    ok(await card('Bau und Funktion').getByLabel('Deine Antwort').inputValue() === 'Meine Lösung', 'offene Antwort bleibt')
    await open(p, 'ich'); ok(await p.getByText('noch nicht sicher', { exact: false }).count() > 0, 'Wiederholliste enthält die Aufgabe')
    for (const [t, x] of [['Favoriten', 'DNA und Replikation'], ['Merksätze', 'Basensequenz'], ['Notizen', 'Ümläuten'], ['Markierungen', 'Erbinformation'], ['Verlauf', 'DNA und Replikation']]) { await p.locator('.seg button', { hasText: t }).click(); ok(await p.locator('main').getByText(x, { exact: false }).count() > 0, `${t} zeigt den Eintrag`) }
    await open(p, 'suche'); await p.locator('main input').fill('replikationsgabel'); await p.waitForSelector('main .item'); ok((await p.locator('main').innerText()).includes('DNA und Replikation'), 'Suche findet Fachbegriff')
    // Backup auf ein zweites Gerät
    await open(p, 'einstellungen'); await p.evaluate(() => { navigator.canShare = undefined })
    const [dl] = await Promise.all([p.waitForEvent('download'), p.getByText('Daten exportieren').click()]); const f = await dl.path()
    const q = await ctx('iPad hoch'); await open(q, 'einstellungen'); await q.locator('input[type=file]').setInputFiles(f); await q.waitForSelector('[role=status]')
    ok(/Einträge übernommen/.test(await q.locator('[role=status]').innerText()), 'Import meldet Erfolg')
    await open(q, 'lektion/bio-dna'); ok(await q.locator('#note').inputValue() === 'Notiz mit Ümläuten', 'Notiz auf zweitem Gerät')
    await open(q, 'einstellungen'); await q.locator('input[type=file]').setInputFiles({ name: 'x.json', mimeType: 'application/json', buffer: Buffer.from('{"app":"fremd"}') }); await q.waitForSelector('.notice.bad'); ok(true, '')
    await q.getByRole('button', { name: 'Dunkel' }).click(); ok(await q.evaluate(() => document.documentElement.dataset.theme) === 'dark', 'Dunkelmodus'); await q.reload(); await q.waitForSelector('h1'); ok(await q.evaluate(() => document.documentElement.dataset.theme) === 'dark', 'Dunkelmodus bleibt')
    await q.getByText('Alle Daten löschen').click(); await q.getByText('Endgültig löschen').click(); await q.waitForTimeout(200); await open(q, 'lektion/bio-dna'); ok(await q.locator('#note').inputValue() === '', 'Daten gelöscht')
    // Lernkalender reagiert auf die Wochenzeit
    await open(p, 'kalender'); const x = await p.locator('main').innerText(); await p.locator('input[type=range]').press('End'); ok(await p.locator('main').innerText() !== x, 'Kalender rechnet neu')
    // Karteikarten: Begriffe einer Lektion lernen, am nächsten Tag kommt nur das Unsichere wieder
    const u = await ctx('iPhone'); await u.clock.install({ time: new Date('2027-01-10T10:00:00') })
    await open(u, 'lektion/bio-dna'); await u.getByText('Begriffe als Karteikarten').click(); await u.waitForSelector('.flash')
    const learn = async (first) => { let k = 0; while (await u.locator('.flash').count()) { const t = await u.locator('.flash .term').innerText(); await u.getByRole('button', { name: 'Antwort zeigen' }).click(); await u.getByRole('button', { name: k++ === 0 && first ? 'Nicht gewusst' : 'Gewusst', exact: true }).click(); await u.waitForTimeout(20); if (k === 1) first = first && t; if (k > 60) break } return [k, first] }
    const [n1, bad] = await learn(true); ok(/auf Anhieb gewusst/.test(await u.locator('main').innerText()) && n1 > 3, 'Kartenrunde endet mit Auswertung')
    await open(u, 'ueben'); ok(/nichts fällig/.test(await u.locator('main').innerText()), 'heute nichts mehr fällig')
    await new Promise((r) => setTimeout(r, 300)); await u.clock.setFixedTime(new Date('2027-01-11T10:00:00')); await u.reload(); await u.waitForSelector('main h1')
    ok(/1 Karte ist heute fällig/.test(await u.locator('main').innerText()), 'am nächsten Tag ist die unsichere Karte fällig')
    await open(u, 'ueben/karten/bio-dna'); ok(await u.locator('.flash .term').innerText() === bad, 'es ist dieselbe Karte'); await learn(false)
    // Gemischte Runde: Antworten sind nicht vorausgefüllt, das Ergebnis wird übernommen
    await open(u, 'ueben/mix'); for (let i = 0; i < 8; i++) { await u.waitForSelector('.task'); const f = u.locator('.task input.field'), o = u.locator('.task .opt'); if (await o.count()) await o.first().click(); else if (await f.count()) { ok(await f.inputValue() === '', 'Feld ist leer'); await f.fill('1') } else { await u.getByText('Lösungsweg zeigen').click(); await u.getByRole('button', { name: 'Noch nicht', exact: true }).click() } if (await u.getByRole('button', { name: 'Prüfen' }).count()) await u.getByRole('button', { name: 'Prüfen' }).click(); const nx = u.getByRole('button', { name: /Nächste Aufgabe|Auswertung/ }); ok(await nx.isVisible(), 'Aufgabe gewertet'); await nx.click(); if (/Runde beendet/.test(await u.locator('h1').innerText())) break }
    ok(/Runde beendet/.test(await u.locator('h1').innerText()) && !/Offen/.test(await u.locator('main .list').innerText()), 'gemischte Runde wird ausgewertet')
    await open(u, 'ich'); ok(/Letzte 7 Tage: [1-9]\d* Aufgaben und [1-9]\d* Karteikarten/.test(await u.locator('main').innerText()), 'Lernübersicht zählt'); await fits(u, 'Lernübersicht'); await u.context().close()
    // Teil-A-Training
    await open(p, 'blf/mathe/training'); await p.getByText('10 gemischte Aufgaben').click()
    for (let i = 0; i < 10; i++) { const opt = p.locator('.task .opt'); if (await opt.count()) await opt.first().click(); else await p.getByLabel('Antwort').fill('1'); await p.getByRole('button', { name: 'Prüfen' }).click(); await p.locator('.answerbox button').click() }
    ok(/von 10 richtig/.test(await p.locator('h1').innerText()), 'Training wird ausgewertet')
    await p.context().close(); await q.context().close()
  },
  async pruefung() {
    await Promise.all(EXAMS.map(async (id, i) => {
      const p = await ctx(i % 2 ? 'iPad hoch' : 'iPhone'), fach = id.split('-')[1]
      await p.clock.install({ time: new Date('2027-01-10T10:00:00') })
      await open(p, `blf/${fach}/pruefung/${id}`); await p.getByText('Prüfung starten').click(); await p.waitForSelector('.task'); await fits(p, id)
      if (fach === 'deutsch') { ok(await p.locator('.task textarea').count() === 0, `${id}: erst wählen, dann schreiben`); await p.getByText('Diese Aufgabe wählen').last().click() }
      ok(await p.locator('.answerbox').count() === 0, `${id}: keine Lösung vor Abgabe`)
      const inp = p.locator('.task input.field, .task textarea').first(); await inp.fill('12')
      if (fach === 'mathe') { await p.clock.fastForward('26:00'); await p.waitForSelector('text=Teil A ist abgegeben'); ok(await inp.evaluate((e) => e.readOnly), `${id}: Teil A nach 25 min gesperrt`) }
      await new Promise((r) => setTimeout(r, 300)) // IndexedDB schreibt asynchron
      await p.reload(); await p.waitForSelector('.task'); ok(await p.locator('.task input.field, .task textarea').first().inputValue() === '12', `${id}: Antwort bleibt nach Neuladen`)
      await p.clock.fastForward('03:00:00'); await p.waitForSelector('.answerbox'); ok(await p.locator('.answerbox').count() === await p.locator('.task').count(), `${id}: automatische Abgabe mit allen Lösungen`)
      for (const s of await p.locator('.answerbox select').all()) await s.selectOption({ index: 1 })
      { const m = await p.locator('main').innerText(); ok(/BE \(\d+ %\)/.test(m), `${id}: Auswertung vollständig`); if (fach === 'deutsch') ok(/von 40 BE/.test(m), `${id}: nur die gewählte Aufgabe zählt`) }; await fits(p, id + ' ausgewertet')
      await p.context().close()
    }))
  },
  async hoeren() {
    const p = await ctx('iPhone'), bar = p.locator('.player')
    // Erklärung: spielt, läuft beim Blättern weiter, merkt sich die Stelle
    await open(p, 'lektion/bio-dna'); await p.getByRole('button', { name: /Erklär’s mir/ }).click()
    await p.waitForFunction(() => +document.querySelector('.seek input')?.value >= 1, null, { timeout: 8000 }).catch(() => ok(false, 'Erklärung läuft nicht')); await fits(p, 'Player iPhone')
    await open(p, 'hoeren/bio-dna'); ok(await bar.getByRole('button', { name: 'Pause' }).isVisible(), 'Erklärung läuft beim Blättern weiter')
    await p.locator('#para-4').click(); await p.waitForFunction(() => document.querySelector('#para-4[data-spoken]'), null, { timeout: 4000 }).catch(() => ok(false, 'Sprung zum Absatz'))
    const at = +await p.locator('.seek input').inputValue(); await bar.getByLabel('15 Sekunden vor').click(); await p.waitForTimeout(700); ok(+await p.locator('.seek input').inputValue() >= at + 14, '15 Sekunden vor')
    await bar.getByLabel(/Tempo/).click(); ok(await bar.getByLabel('Tempo 1,15-fach, ändern').isVisible(), 'Tempo ändert sich')
    await bar.getByRole('button', { name: 'Pause' }).click(); await bar.getByLabel('Player schließen').click(); await p.waitForTimeout(300); ok(await bar.count() === 0, 'Player schließt')
    await p.reload(); await open(p, 'lektion/bio-dna'); ok(await p.getByRole('button', { name: /Weiterhören ab/ }).isVisible(), 'Stelle bleibt nach Neuladen')
    await p.context().close()
    // Vorlesen: mit nachgebildeter Gerätestimme, weil Chromium hier keine mitbringt
    const q = await ctx('iPad quer')
    await q.addInitScript(() => {
      window.said = []; let cur = null
      const fake = { speaking: false, pending: false, getVoices: () => [{ name: 'Anna', lang: 'de-DE', voiceURI: 'anna', localService: true }, { name: 'Daniel', lang: 'en-GB', voiceURI: 'daniel', localService: true }], addEventListener() {}, removeEventListener() {}, cancel() { const c = cur; cur = null; this.speaking = false; if (c) { clearTimeout(c.t); setTimeout(() => c.onerror?.({ error: 'canceled' })) } }, speak(u) { this.speaking = true; cur = u; window.said.push([u.text, u.voice?.name]); setTimeout(() => u.onstart?.(), 5); u.t = setTimeout(() => { if (cur === u) { cur = null; this.speaking = false; u.onend?.() } }, window.tempo ?? 60) } }
      Object.defineProperty(window, 'speechSynthesis', { value: fake }); window.SpeechSynthesisUtterance = class { constructor(t) { this.text = t } }
    })
    await open(q, 'lektion/phy-bremsen'); await q.getByRole('button', { name: 'Seite vorlesen' }).click(); await q.waitForTimeout(900)
    const said = () => q.evaluate(() => window.said), lit = () => q.locator('[data-spoken]').innerText()
    ok((await said()).length > 5 && await q.locator('[data-spoken]').count() === 1, 'Vorlesen läuft und zeigt genau einen Absatz')
    await q.evaluate(() => { window.tempo = 1e6 }); await q.waitForTimeout(200)
    const b2 = q.locator('.player'), one = await lit(); await b2.getByLabel('Nächster Absatz').click(); await q.waitForTimeout(150); ok(await lit() !== one, 'nächster Absatz')
    const target = q.locator('section[data-lesen]').nth(2).locator('p').first(); await target.click(); await q.waitForTimeout(200); ok(await target.getAttribute('data-spoken') !== null, 'Tippen springt zum Absatz')
    await b2.getByRole('button', { name: 'Pause' }).click(); const n = (await said()).length; await q.waitForTimeout(200); ok((await said()).length === n, 'Pause hält an')
    await b2.getByRole('button', { name: 'Abspielen' }).click(); await q.waitForTimeout(150); ok((await said()).at(-1)[0] === (await said()).at(-2)[0], 'setzt am selben Satz fort'); await fits(q, 'Player iPad')
    await open(q, 'faecher'); ok(await b2.count() === 0, 'Vorlesen endet beim Verlassen')
    // Alle Lektionen: kein Quelltext, keine leeren oder überlangen Stücke
    await q.evaluate(() => { window.tempo = 0 })
    for (const l of LESSONS.filter((_, i) => i % 4 === 0)) {
      await open(q, 'lektion/' + l); await q.evaluate(() => { window.said = [] }); await q.getByRole('button', { name: 'Seite vorlesen' }).click()
      await q.waitForFunction(() => !document.querySelector('.player'), null, { timeout: 20000 }).catch(() => ok(false, l + ': endet nicht'))
      const t = await said(); ok(t.length > 30, `${l}: nur ${t.length} Stücke`)
      const odd = t.find(([x]) => /\\[a-z]|undefined|\*\*|:::/.test(x) || x.length > 420); ok(!odd || l === 'inf-regex', `${l}: nicht sprechbar: ${odd?.[0]}`)
      if (l === 'eng-literature') ok(t.some((x) => x[1] === 'Daniel') && t.some((x) => x[1] === 'Anna'), 'Englisch und Deutsch mit eigener Stimme')
    }
    await q.context().close()
  },
  async offline() {
    const p = await ctx('iPhone', { serviceWorkers: 'allow' }); await open(p, ''); await p.evaluate(() => navigator.serviceWorker.ready)
    await p.waitForFunction(async () => (await caches.keys()).length > 0 && !(await navigator.serviceWorker.getRegistration()).installing)
    await p.reload(); await p.waitForFunction(() => !!navigator.serviceWorker.controller)
    const audio = readdirSync(dist + '/media').filter((f) => f.endsWith('.mp3'))
    if (audio.length) { await open(p, 'einstellungen'); await p.getByText('Englische Hörtexte laden').click(); await p.waitForSelector('text=Gespeichert', { timeout: 30000 }); await p.getByLabel('Erklärungen auswählen').selectOption('media/erklaert/bio-'); await p.getByText('Erklärungen laden').click(); await p.waitForFunction(() => [...document.querySelectorAll('button')].filter((b) => b.textContent === 'Gespeichert').length === 2, null, { timeout: 40000 }).catch(() => ok(false, 'Erklärungen laden')) }
    srv.close()
    for (const r of ['', 'fach/phy', 'lektion/' + LESSONS[0], 'lektion/' + LESSONS.at(-1), 'modelle/dna', 'modelle/graph', 'suche', 'ueben/karten/phy', 'hoeren/bio-dna', 'blf/mathe/training']) { await p.goto(srv.url + '#/' + r); await p.reload(); await p.waitForSelector('main h1', { timeout: 8000 }).catch(() => ok(false, 'offline: ' + r)); ok(!/nicht geladen/.test(await p.locator('main').innerText()), 'offline geladen: ' + r) }
    if (audio.length) { const d = await p.evaluate((f) => new Promise((r) => { const a = new Audio('./media/' + f); a.onloadedmetadata = () => r(a.duration); a.onerror = () => r(0) }), audio[0]); ok(d > 20, 'Hörtext offline abspielbar')
      await open(p, 'lektion/bio-dna'); await p.getByRole('button', { name: /Erklär’s mir/ }).click(); await p.waitForFunction(() => +document.querySelector('.seek input')?.value >= 1, null, { timeout: 8000 }).catch(() => ok(false, 'Erklärung offline')); ok(await p.locator('.player .notice').count() === 0, 'keine Fehlermeldung offline') }
    await p.context().close()
  },
}
const t0 = Date.now(), run = async (k) => { try { await T[k]() } catch (e) { ok(false, `${k}: ${e.message.split('\n').slice(0, 4).join(' ')}`) } }
await Promise.all(parts.filter((k) => k !== 'offline').map(run))
if (parts.includes('offline')) await run('offline')
await browser.close(); srv.close()
console.log(`${count} Prüfungen, ${fails.length} Fehler, ${Math.round((Date.now() - t0) / 1000)} s`)
process.exit(fails.length ? 1 : 0)
