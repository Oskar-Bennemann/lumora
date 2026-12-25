import { useSyncExternalStore } from 'react'
let waiting: ServiceWorker | null = null
const subs = new Set<() => void>()
export function registerSW() {
  if (!('serviceWorker' in navigator)) return
  let hadController = !!navigator.serviceWorker.controller
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (hadController) location.reload(); hadController = true })
  navigator.serviceWorker.register('./sw.js').then((reg) => {
    const found = () => {
      if (reg.waiting && navigator.serviceWorker.controller) { waiting = reg.waiting; subs.forEach((f) => f()) }
    }
    found()
    reg.addEventListener('updatefound', () => reg.installing?.addEventListener('statechange', found))
  }).catch((e) => console.warn('Offline-Modus nicht verfügbar:', e))
}
export const useUpdate = () => useSyncExternalStore((f) => { subs.add(f); return () => { subs.delete(f) } }, () => waiting)
export const applyUpdate = () => waiting?.postMessage('skip-waiting')
