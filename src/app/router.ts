import { useSyncExternalStore } from 'react'
/** Hash-Router: funktioniert ohne Serverregeln und offline. */
const read = () => decodeURIComponent(location.hash.replace(/^#\/?/, ''))
export function useRoute(): string[] {
  const h = useSyncExternalStore((f) => { addEventListener('hashchange', f); return () => removeEventListener('hashchange', f) }, read)
  return h.split('/').filter(Boolean)
}
export const go = (path: string) => { location.hash = '#/' + path }
