import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'

export interface Label { ink?: string; text: string; at: THREE.Vector3 }
export interface Built { object: THREE.Object3D; labels?: Label[]; tick?: (dt: number) => void }
/**
 * 3D-Bühne: baut die Szene bei Änderung von deps neu, zeichnet nur bei Bedarf und gibt Speicher frei.
 * Antippen meldet userData.pick des getroffenen Objekts.
 */
export function Stage3D({ build, deps, distance = 8, height = 400, labels = true, onPick, spin = false, aria, elevation = 0.25 }: {
  build: () => Built; deps: unknown[]; distance?: number; height?: number; labels?: boolean; onPick?: (id: string | null) => void; spin?: boolean; aria: string; elevation?: number
}) {
  const host = useRef<HTMLDivElement>(null)
  const api = useRef<{ swap: (b: Built, labels: boolean) => void; spin: (v: boolean) => void } | null>(null)
  const pick = useRef(onPick)
  pick.current = onPick
  useEffect(() => {
    const el = host.current!
    let gl: THREE.WebGLRenderer
    try { gl = new THREE.WebGLRenderer({ antialias: true, alpha: true }) } catch {
      el.innerHTML = '<p class="notice" style="margin:16px">3D wird auf diesem Gerät nicht unterstützt. Alle Informationen stehen auch im Text.</p>'
      return
    }
    gl.setPixelRatio(Math.min(devicePixelRatio, 2))
    el.prepend(gl.domElement)
    const scene = new THREE.Scene()
    scene.add(new THREE.HemisphereLight(0xffffff, 0x8890a0, 2.1))
    const sun = new THREE.DirectionalLight(0xffffff, 2)
    sun.position.set(4, 7, 6); scene.add(sun)
    const cam = new THREE.PerspectiveCamera(40, 1, 0.05, 500)
    cam.position.set(0, distance * Math.sin(elevation), distance * Math.cos(elevation))
    const ctl = new OrbitControls(cam, gl.domElement)
    ctl.enableDamping = true; ctl.enablePan = false; ctl.minDistance = distance * 0.35; ctl.maxDistance = distance * 2.2; ctl.autoRotateSpeed = 1.2
    let cur: Built | null = null, tags: { el: HTMLElement; at: THREE.Vector3 }[] = [], raf = 0, last = 0, idle = 0, visible = true
    const free = (o: THREE.Object3D) => o.traverse((c) => { const m = c as THREE.Mesh; m.geometry?.dispose(); (Array.isArray(m.material) ? m.material : [m.material]).forEach((x) => x?.dispose()) })
    const v = new THREE.Vector3()
    const frame = (now: number) => {
      raf = 0
      const dt = Math.min((now - last) / 1000, 0.05); last = now
      cur?.tick?.(dt)
      const moved = ctl.update()
      gl.render(scene, cam)
      for (const t of tags) {
        v.copy(t.at); if (cur) cur.object.localToWorld(v); v.project(cam)
        t.el.style.left = `${(v.x * 0.5 + 0.5) * el.clientWidth}px`; t.el.style.top = `${(-v.y * 0.5 + 0.5) * el.clientHeight}px`
        t.el.style.visibility = v.z < 1 && Math.abs(v.x) < 1 && Math.abs(v.y) < 1 ? 'visible' : 'hidden'
      }
      idle = moved || cur?.tick || ctl.autoRotate ? 0 : idle + 1
      if (idle < 4) ask()
    }
    const ask = () => { if (!raf && visible) raf = requestAnimationFrame(frame) }
    const wake = () => { idle = 0; ask() }
    ctl.addEventListener('change', wake); ctl.addEventListener('start', wake)
    const size = () => { gl.setSize(el.clientWidth, el.clientHeight); cam.aspect = el.clientWidth / el.clientHeight; cam.fov = cam.aspect < 1 ? 40 / Math.max(cam.aspect, 0.6) : 40; cam.updateProjectionMatrix(); wake() }
    const ro = new ResizeObserver(size); ro.observe(el)
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; wake() }); io.observe(el)
    let dx = 0, dy = 0
    const down = (e: PointerEvent) => { dx = e.clientX; dy = e.clientY }
    const up = (e: PointerEvent) => {
      if (Math.hypot(e.clientX - dx, e.clientY - dy) > 7 || !cur || !pick.current) return
      const r = el.getBoundingClientRect(), ray = new THREE.Raycaster()
      ray.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1), cam)
      let o: THREE.Object3D | null = ray.intersectObject(cur.object, true)[0]?.object ?? null
      while (o && !o.userData.pick) o = o.parent
      pick.current(o?.userData.pick ?? null)
    }
    gl.domElement.addEventListener('pointerdown', down); gl.domElement.addEventListener('pointerup', up)
    api.current = {
      swap(b, show) {
        if (cur) { scene.remove(cur.object); free(cur.object) }
        tags.forEach((t) => t.el.remove())
        cur = b; scene.add(b.object)
        tags = show ? (b.labels ?? []).map((l) => { const s = document.createElement('span'); s.className = l.ink ? 'lab3 atom' : 'lab3'; if (l.ink) s.style.color = l.ink; s.textContent = l.text; el.append(s); return { el: s, at: l.at } }) : []
        wake()
      },
      spin(x) { ctl.autoRotate = x && !matchMedia('(prefers-reduced-motion: reduce)').matches; wake() },
    }
    return () => { cancelAnimationFrame(raf); raf = -1; ro.disconnect(); io.disconnect(); ctl.dispose(); if (cur) free(cur.object); gl.dispose(); gl.forceContextLoss(); el.innerHTML = ''; api.current = null }
  }, [])
  useEffect(() => { api.current?.swap(build(), labels) }, [...deps, labels])
  useEffect(() => { api.current?.spin(spin) }, [spin])
  return <div ref={host} className="stage" role="img" aria-label={aria} style={{ height, overflow: 'hidden' }} />
}
export const mat = (color: THREE.ColorRepresentation, opts: THREE.MeshStandardMaterialParameters = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.42, metalness: 0.05, ...opts })
export function ball(r: number, color: THREE.ColorRepresentation, at: THREE.Vector3, pick?: string, opts?: THREE.MeshStandardMaterialParameters) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 32, 20), mat(color, opts))
  m.position.copy(at); if (pick) m.userData.pick = pick
  return m
}
export function rod(a: THREE.Vector3, b: THREE.Vector3, r: number, color: THREE.ColorRepresentation, pick?: string) {
  const d = b.clone().sub(a), m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, d.length(), 14), mat(color))
  m.position.copy(a).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); if (pick) m.userData.pick = pick
  return m
}
export { THREE }
