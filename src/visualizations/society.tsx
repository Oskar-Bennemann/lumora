import { useState } from 'react'
import { de, Readout, Seg, Slider } from '../design-system/ui'
import { Svg } from './Plot'

type Ev = [year: number, label: string, title: string, text: string]
const SETS: Record<string, { from: number; to: number; unit: string; ev: Ev[] }> = {
  kalterkrieg: { from: 1945, to: 1992, unit: '', ev: [
    [1945, '1945', 'Potsdamer Konferenz', 'Die Siegermächte vereinbaren Grundsätze für das besetzte Deutschland. Die Gegensätze zwischen den USA und der UdSSR werden sichtbar.'], [1947, '1947', 'Truman-Doktrin und Marshall-Plan', 'Die USA wollen die Ausbreitung des Kommunismus eindämmen und helfen beim Wiederaufbau Europas.'], [1948.5, '1948/49', 'Berlin-Blockade', 'Die Sowjetunion sperrt die Landwege nach West-Berlin. Die Westmächte versorgen die Stadt fast ein Jahr über eine Luftbrücke.'], [1949.4, '1949', 'Gründung der NATO', 'Westliches Verteidigungsbündnis unter Führung der USA.'], [1955, '1955', 'Warschauer Vertrag', 'Militärbündnis unter Führung der Sowjetunion.'], [1961.6, '1961', 'Mauerbau', 'Die DDR riegelt am 13. August die Grenze zu West-Berlin ab.'], [1962.8, '1962', 'Kuba-Krise', 'Sowjetische Raketen auf Kuba bringen die Welt an den Rand eines Atomkriegs.'], [1975.6, '1975', 'KSZE-Schlussakte', '35 Staaten vereinbaren in Helsinki unveränderte Grenzen und die Achtung der Menschenrechte.'], [1979.9, '1979', 'NATO-Doppelbeschluss und Afghanistan', 'Neue Aufrüstung und der sowjetische Einmarsch beenden die Entspannung.'], [1985.2, '1985', 'Gorbatschow', 'Glasnost und Perestroika leiten einen Kurswechsel der Sowjetunion ein.'], [1987.9, '1987', 'INF-Vertrag', 'Die USA und die UdSSR vernichten eine ganze Klasse atomarer Raketen.'], [1991.9, '1991', 'Auflösung der UdSSR', 'Die Sowjetunion zerfällt in unabhängige Staaten.']] },
  deutschland: { from: 1945, to: 1991, unit: '', ev: [
    [1945, '1945', 'Vier Besatzungszonen', 'Deutschland und Berlin werden unter den Alliierten aufgeteilt.'], [1949.5, '1949', 'Zwei Staaten', 'Am 23. Mai wird das Grundgesetz verkündet, am 7. Oktober die DDR gegründet.'], [1953.5, '1953', 'Volksaufstand in der DDR', 'Am 17. Juni protestieren etwa eine Million Menschen. Sowjetische Panzer schlagen den Aufstand nieder.'], [1955.4, '1955', 'Einbindung in die Bündnisse', 'Die Bundesrepublik tritt der NATO bei, die DDR gehört zum Warschauer Vertrag.'], [1961.6, '1961', 'Mauerbau', 'Bis dahin hatten rund 2,7 Millionen Menschen die DDR verlassen.'], [1968.3, '1968', 'Studentenbewegung', 'Junge Menschen in der Bundesrepublik fordern Mitbestimmung und eine Aufarbeitung der NS-Zeit.'], [1972.9, '1972', 'Grundlagenvertrag', 'Beide Staaten regeln ihre Beziehungen. 1973 werden beide in die UNO aufgenommen.'], [1976.9, '1976', 'Ausbürgerung Wolf Biermanns', 'Viele Künstler protestieren öffentlich, zahlreiche verlassen später die DDR.'], [1989.8, '1989', 'Friedliche Revolution', 'Am 9. Oktober demonstrieren in Leipzig rund 70.000 Menschen. Am 9. November fällt die Mauer.'], [1990.8, '1990', 'Deutsche Einheit', 'Am 3. Oktober tritt die DDR der Bundesrepublik bei.']] },
  mensch: { from: -4.2, to: 0.1, unit: 'Mio. Jahre', ev: [
    [-3.8, 'vor etwa 3,9 bis 2,9 Mio. Jahren', 'Australopithecus afarensis', 'Aufrechter Gang, aber noch kleines Gehirn (rund 400 bis 550 cm³). Fundorte in Ostafrika, bekanntester Fund: „Lucy“.'], [-2.3, 'vor etwa 2,4 bis 1,4 Mio. Jahren', 'Homo habilis', 'Größeres Gehirn (rund 550 bis 700 cm³), einfache Steinwerkzeuge.'], [-1.7, 'vor etwa 1,9 Mio. bis 110.000 Jahren', 'Homo erectus', 'Verließ als erste Menschenform Afrika, nutzte Faustkeile und später Feuer. Gehirn rund 550 bis 1100 cm³.'], [-0.4, 'vor etwa 400.000 bis 40.000 Jahren', 'Homo neanderthalensis', 'Angepasst an kaltes Klima in Europa und Westasien. Gehirn im Mittel so groß wie beim heutigen Menschen oder größer.'], [-0.05, 'seit etwa 300.000 Jahren', 'Homo sapiens', 'Entstand in Afrika und besiedelte die ganze Erde. Vermischte sich mit Neandertalern.']] },
}
export function Timeline({ params }: { params: Record<string, string> }) {
  const [set, setSet] = useState(params.set && SETS[params.set] ? params.set : 'kalterkrieg')
  const [i, setI] = useState(0), s = SETS[set], X = (y: number) => 34 + ((y - s.from) / (s.to - s.from)) * 572
  const e = s.ev[i]
  return (
    <div>
      {!params.set && <div style={{ padding: '0 18px' }}><Seg label="Zeitleiste" value={set} onChange={(v) => { setSet(v); setI(0) }} options={[['kalterkrieg', 'Kalter Krieg'], ['deutschland', 'Deutschland'], ['mensch', 'Mensch']]} /></div>}
      <Svg viewBox="0 0 640 120" role="group" aria-label="Zeitleiste"><line x1={20} x2={620} y1={70} y2={70} stroke="var(--text-3)" strokeWidth={3} strokeLinecap="round" />
        {(set === 'mensch' ? [-4, -3, -2, -1, 0] : [1945, 1950, 1955, 1960, 1965, 1970, 1975, 1980, 1985, 1990]).map((y) => <text key={y} x={X(y)} y={104} textAnchor="middle">{set === 'mensch' ? (y ? `${-y} Mio.` : 'heute') : y}</text>)}
        {s.ev.map((v, j) => <g key={j} role="button" tabIndex={0} aria-label={`${v[1]}: ${v[2]}`} aria-pressed={i === j} style={{ cursor: 'pointer' }} onClick={() => setI(j)} onKeyDown={(k) => { if (k.key === 'Enter' || k.key === ' ') { k.preventDefault(); setI(j) } }}><rect x={X(v[0]) - 12} y={36} width={24} height={58} fill="transparent" /><circle cx={X(v[0])} cy={70} r={i === j ? 12 : 8} fill={i === j ? 'var(--c)' : 'var(--surface)'} stroke="var(--c)" strokeWidth={3} /></g>)}
        <text x={Math.max(60, Math.min(580, X(e[0])))} y={36} textAnchor="middle" className="strong" style={{ fontSize: 'calc(16px * var(--k, 1))' }}>{set === 'mensch' ? '' : e[1]}</text></Svg>
      <div className="controls"><div role="status" style={{ minHeight: 104 }}><b>{e[2]}</b> <span className="small">{e[1]}</span><p>{e[3]}</p></div><div className="row between"><button className="btn" disabled={i === 0} onClick={() => setI(i - 1)}>Früher</button><span className="small num">{i + 1} von {s.ev.length}</span><button className="btn" disabled={i === s.ev.length - 1} onClick={() => setI(i + 1)}>Später</button></div></div>
    </div>
  )
}
export function Market() {
  const [dn, setDn] = useState(0), [sn, setSn] = useState(0), [cap, setCap] = useState<number | null>(null)
  // Nachfrage: q = 10 + dn − p; Angebot: q = p − 0 + sn (p in €, q in Tausend Stück)
  const D = (p: number) => Math.max(0, 10 + dn - p), S = (p: number) => Math.max(0, p + sn)
  const p0 = (10 + dn - sn) / 2, q0 = D(p0), X = (q: number) => 58 + (q / 14) * 480, Y = (p: number) => 330 - (p / 14) * 300
  const ln = (f: (p: number) => number) => Array.from({ length: 57 }, (_, i) => i / 4).filter((p) => f(p) > 0 && f(p) <= 14).map((p) => `${X(f(p))},${Y(p)}`).join(' ')
  const p = cap ?? p0, gap = D(p) - S(p)
  return (
    <div className="body">
      <Svg viewBox="0 0 560 380" role="img" aria-label="Marktdiagramm">
        <line x1={58} x2={545} y1={330} y2={330} stroke="var(--text-3)" strokeWidth={1.5} /><line x1={58} x2={58} y1={20} y2={330} stroke="var(--text-3)" strokeWidth={1.5} />{[2, 4, 6, 8, 10, 12].map((v) => <g key={v}><text x={X(v)} y={350} textAnchor="middle">{v}</text><text x={48} y={Y(v) + 4} textAnchor="end">{v}</text></g>)}<text x={545} y={373} textAnchor="end" className="strong">Menge in 1000 Stück</text><text x={8} y={14} className="strong">Preis in €</text>
        {(dn !== 0 || sn !== 0) && <><polyline points={ln((q) => Math.max(0, 10 - q))} fill="none" stroke="var(--s1)" opacity={0.3} strokeWidth={2} strokeDasharray="5 5" /><polyline points={ln((q) => q)} fill="none" stroke="var(--s2)" opacity={0.3} strokeWidth={2} strokeDasharray="5 5" /></>}
        <polyline points={ln(D)} fill="none" stroke="var(--s1)" strokeWidth={3.4} /><polyline points={ln(S)} fill="none" stroke="var(--s2)" strokeWidth={3.4} />
        {cap === null ? <><path d={`M58 ${Y(p0)}H${X(q0)}V330`} fill="none" stroke="var(--text-2)" strokeDasharray="4 5" /><circle cx={X(q0)} cy={Y(p0)} r={8} fill="var(--c)" stroke="var(--surface)" strokeWidth={2.5} /></> : <><line x1={58} x2={545} y1={Y(p)} y2={Y(p)} stroke="var(--c)" strokeWidth={2.5} /><line x1={X(Math.min(D(p), S(p)))} x2={X(Math.max(D(p), S(p)))} y1={Y(p)} y2={Y(p)} stroke="var(--bad)" strokeWidth={8} opacity={0.75} /></>}
      </Svg>
      <div className="controls">
        <div className="row small" style={{ gap: 14 }}><span style={{ color: 'var(--s1)', fontWeight: 650 }}>Nachfrage</span><span style={{ color: 'var(--s2)', fontWeight: 650 }}>Angebot</span></div>
        <Slider label="Nachfrage verschieben" value={dn} min={-4} max={4} step={0.5} onChange={setDn} /><Slider label="Angebot verschieben" value={sn} min={-4} max={4} step={0.5} onChange={setSn} />
        <Seg label="Preis" value={cap === null ? 'frei' : 'fest'} onChange={(v) => setCap(v === 'frei' ? null : 3)} options={[['frei', 'Freie Preisbildung'], ['fest', 'Fester Preis']]} />{cap !== null && <Slider label="Festgelegter Preis" value={cap} min={1} max={10} step={0.5} unit="€" onChange={setCap} />}
        {cap === null ? <Readout items={[['Gleichgewichtspreis', de(p0) + ' €'], ['Gleichgewichtsmenge', de(q0 * 1000, 0) + ' Stück']]} /> : <Readout items={[['Nachgefragt', de(D(p) * 1000, 0)], ['Angeboten', de(S(p) * 1000, 0)]]} />}
        <p role="status" className="small">{cap === null ? 'Beim Gleichgewichtspreis stimmen angebotene und nachgefragte Menge überein.' : Math.abs(gap) < 0.01 ? 'Der feste Preis entspricht dem Gleichgewicht.' : gap > 0 ? `Nachfrageüberhang: Es fehlen ${de(gap * 1000, 0)} Stück.` : `Angebotsüberhang: ${de(-gap * 1000, 0)} Stück bleiben übrig.`}</p>
      </div>
    </div>
  )
}
export function Enso() {
  const [m, setM] = useState<'normal' | 'nino'>('normal'), n = m === 'nino'
  const th = n ? 'M70 226 C250 236 420 224 590 214' : 'M70 262 C250 246 430 206 590 176', cloud = (x: number, y: number) => <g fill="var(--text-3)"><ellipse cx={x} cy={y} rx={38} ry={15} /><circle cx={x - 14} cy={y - 11} r={16} /><circle cx={x + 11} cy={y - 14} r={19} />{[-20, -4, 12, 26].map((d) => <line key={d} x1={x + d} x2={x + d - 6} y1={y + 20} y2={y + 38} stroke="var(--s1)" strokeWidth={2.5} strokeLinecap="round" />)}</g>
  const wind = (x1: number, x2: number, y: number, w: number) => { const s = Math.sign(x2 - x1); return <g stroke="var(--c)" strokeWidth={w} fill="none" strokeLinecap="round"><path d={`M${x1} ${y}H${x2}M${x2 - s * 11} ${y - 8}L${x2} ${y}L${x2 - s * 11} ${y + 8}`} /></g> }
  return (
    <div>
      <div style={{ padding: '0 18px 6px' }}><Seg label="Zustand" value={m} onChange={setM} options={[['normal', 'Normaljahr'], ['nino', 'El Niño']]} /></div>
      <Svg viewBox="0 0 660 320" role="img" aria-label="Querschnitt durch den tropischen Pazifik">
        <rect x={70} y={150} width={520} height={150} fill="#3d72b8" /><path d={th + ' V150 H70Z'} fill="#e08a4b" opacity={0.85} /><path d={th} stroke="#fff" strokeWidth={2} strokeDasharray="7 5" fill="none" />
        <path d="M0 300V142q40-12 70 4v154z" fill="#8a7a5c" /><path d="M590 300V148l26-60 20 14 24-22v220z" fill="#8a7a5c" />
        <text x={6} y={292} style={{ fill: '#fff' }}>West</text><text x={6} y={128}>Indonesien</text><text x={654} y={72} textAnchor="end">Peru</text><text x={654} y={292} textAnchor="end" style={{ fill: '#fff' }}>Ost</text>
        <text x={n ? 300 : 120} y={182} style={{ fill: '#3a1c06', fontWeight: 650 }}>warmes Wasser</text><text x={220} y={286} style={{ fill: '#fff', fontWeight: 650 }}>kaltes, nährstoffreiches Wasser</text>
        {n ? <>{cloud(400, 72)}{wind(500, 420, 122, 3)}{wind(210, 330, 122, 4)}<text x={330} y={142} textAnchor="middle" className="strong">Passat schwach oder umgekehrt</text><text x={468} y={205} style={{ fill: '#3a1c06' }}>Auftrieb schwach</text></> : <>{cloud(120, 66)}{wind(540, 210, 122, 5)}<text x={380} y={142} textAnchor="middle" className="strong">Passatwind</text><path d="M560 262V176M551 188l9-12 9 12" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" /><text x={548} y={236} textAnchor="end" style={{ fill: '#fff' }}>Auftrieb</text></>}
      </Svg>
      <div className="controls"><p role="status" style={{ minHeight: 96 }}>{n ? 'Der Passat lässt nach. Das warme Wasser schwappt nach Osten, der Auftrieb vor Peru schwächt sich ab. Dort fehlen Nährstoffe, die Fischerei bricht ein, und Starkregen trifft die Küstenwüste. In Indonesien und Australien drohen Dürre und Waldbrände.' : 'Kräftige Passatwinde schieben warmes Oberflächenwasser nach Westen. Dort steigt feuchte Luft auf, es regnet viel. Vor Peru quillt kaltes, nährstoffreiches Wasser auf: gut für den Fischfang, aber die Küste bleibt trocken.'}</p><p className="small">Schematischer Schnitt entlang des Äquators, Tiefe stark überhöht. Gestrichelt: Sprungschicht zwischen warmem und kaltem Wasser.</p></div>
    </div>
  )
}
