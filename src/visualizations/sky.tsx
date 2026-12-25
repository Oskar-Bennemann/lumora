import { useState } from 'react'
import { dayLength, skyDirection } from '../simulations/physics'
import { de, Readout, Seg, Slider, Toggle } from '../design-system/ui'
import { ball, mat, Stage3D, THREE, type Label } from './Stage3D'

const DEC = { sommer: 23.44, gleich: 0, winter: -23.44 } as const, R = 3
const vec = (lat: number, dec: number, hour: number, r = R) => { const d = skyDirection(lat, dec, hour); return new THREE.Vector3(d.east * r, d.up * r, -d.north * r) }
const clock = (t: number) => `${Math.floor(t)}:${String(Math.round((t % 1) * 60)).padStart(2, '0')}`
const AZ = ['Nord', 'Nordost', 'Ost', 'Südost', 'Süd', 'Südwest', 'West', 'Nordwest']
export function Sky() {
  const [lat, setLat] = useState(51), [season, setSeason] = useState<keyof typeof DEC>('sommer'), [t, setT] = useState(10), [stars, setStars] = useState(true), [labels, setLabels] = useState(true)
  const dec = DEC[season], sun = skyDirection(lat, dec, (t - 12) * 15), day = dayLength(lat, dec)
  const build = () => {
    const g = new THREE.Group(), labs: Label[] = []
    const line = (pts: THREE.Vector3[], color: string, opacity = 1) => g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color, transparent: true, opacity })))
    const circle = (d: number, color: string, op: number) => { let run: THREE.Vector3[] = [], up: boolean | null = null; for (let i = 0; i <= 240; i++) { const p = vec(lat, d, -180 + i * 1.5), u = p.y >= 0; if (up !== null && u !== up) { line(run, color, up ? op : op * 0.22); run = [run.at(-1)!] } run.push(p); up = u } line(run, color, up ? op : op * 0.22) }
    const ground = new THREE.Mesh(new THREE.CircleGeometry(R, 72), mat('#6f9a6a', { transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false })); ground.rotation.x = -Math.PI / 2; g.add(ground)
    const dome = new THREE.Mesh(new THREE.SphereGeometry(R, 48, 20, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#7fa8e8', transparent: true, opacity: 0.1, side: THREE.DoubleSide, depthWrite: false })); g.add(dome)
    line(Array.from({ length: 97 }, (_, i) => new THREE.Vector3(R * Math.cos((i / 48) * Math.PI), 0, R * Math.sin((i / 48) * Math.PI))), '#8a92a3')
    ;([['N', 0, -1], ['O', 1, 0], ['S', 0, 1], ['W', -1, 0]] as const).forEach(([n, x, z]) => labs.push({ text: n, at: new THREE.Vector3(x * R * 1.09, 0, z * R * 1.09) }))
    const person = new THREE.Group(); person.add(ball(0.075, '#3c4350', new THREE.Vector3(0, 0.34, 0))); const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 0.16, 4, 12), mat('#3c4350')); body.position.y = 0.16; person.add(body); g.add(person)
    // Himmelsachse und Polarstern
    const pole = vec(lat, 90, 0); line([pole.clone().multiplyScalar(-1), pole], '#a88b2f', 0.9); g.add(ball(0.07, '#ffe9a8', pole, undefined, { emissive: new THREE.Color('#ffd35c'), emissiveIntensity: 0.8 })); labs.push({ text: 'Polarstern', at: pole.clone().multiplyScalar(1.08) })
    circle(dec, '#e08a1e', 1)
    if (stars) { for (const d of [75, 60, 45, 15, -20]) circle(d, '#7f8db3', 0.45); for (const [d, h] of [[75, 40], [62, 75], [60, 160], [47, -60], [15, 20], [-20, -30], [78, 220], [45, 130]]) { const p = vec(lat, d, h + (t - 12) * 15); if (p.y > 0) g.add(ball(0.035, '#dfe7ff', p, undefined, { emissive: new THREE.Color('#9fb4ff'), emissiveIntensity: 0.6 })) } }
    const s = vec(lat, dec, (t - 12) * 15), up = s.y > 0
    g.add(ball(0.17, up ? '#ffc53d' : '#9a8350', s, undefined, up ? { emissive: new THREE.Color('#ff9d1e'), emissiveIntensity: 0.7 } : {})); labs.push({ text: up ? 'Sonne' : 'Sonne unter dem Horizont', at: s.clone().multiplyScalar(1.12) })
    return { object: g, labels: labs }
  }
  return (
    <div className="body">
      <Stage3D aria="Himmelshalbkugel mit Sonnenbahn und Himmelsachse" build={build} deps={[lat, season, t, stars]} distance={10.5} height={430} labels={labels} elevation={0.42} />
      <div className="controls">
        <Slider label="Geographische Breite" value={lat} min={0} max={90} step={1} unit="° N" onChange={setLat} />
        <Seg label="Jahreszeit" value={season} onChange={setSeason} options={[['sommer', '21. Juni'], ['gleich', '21. März'], ['winter', '21. Dez.']]} />
        <label className="slider"><span>Wahre Ortszeit<output>{clock(t)} Uhr</output></span><input type="range" min={0} max={23.75} step={0.25} value={t} onChange={(e) => setT(+e.target.value)} /></label>
        <Readout items={[['Sonnenhöhe', de(sun.altitude, 0) + '°'], ['Richtung', Math.abs(sun.altitude) > 89 ? 'Zenit' : AZ[Math.round(sun.azimuth / 45) % 8]], ['Tageslänge', de(day, 1) + ' h'], ['Höhe des Polarsterns', de(lat, 0) + '°']]} />
        <Toggle label="Sterne und ihre Bahnen" value={stars} onChange={setStars} /><Toggle label="Beschriftung" value={labels} onChange={setLabels} />
        <p className="small">Um 12 Uhr wahrer Ortszeit steht die Sonne genau im Süden. Deine Uhr geht davon etwas ab. Sachsen liegt bei etwa 51° N. Die Lichtbrechung der Atmosphäre ist nicht berücksichtigt.</p>
      </div>
    </div>
  )
}
