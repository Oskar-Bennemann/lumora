import { useSyncExternalStore } from 'react'
import { clearAll, readAll, writeMany, type Rec } from './db'

/**
 * Zustand im Speicher, jede Änderung wird sofort nach IndexedDB geschrieben.
 * Schlüssel: progress:<lektion>, task:<lektion>/<titel>, fav:<lektion>, note:<lektion>,
 * mark:<lektion>/<hash>, merk:<lektion>/<hash>, hist:<zeit>, exam:<zeit>, card:<lektion>/<begriff>, hoer:<lektion> (Sekunde), gehoert:<lektion>, day:<tag>/<gerät>, plan:*, set:*
 */
const mem = new Map<string, Rec>()
const subs = new Set<() => void>()
let version = 0
export let storageError: string | null = null

function emit() { version++; subs.forEach((f) => f()) }
function persist(rs: Rec[]) {
  writeMany(rs).catch((e) => { storageError = String(e?.message ?? e); emit() })
}
export async function hydrate() {
  try {
    for (const r of await readAll()) mem.set(r.key, r)
    void navigator.storage?.persist?.()
  } catch (e) {
    storageError = e instanceof Error ? e.message : String(e)
  }
  emit()
}
export function get<T>(key: string): T | undefined {
  const r = mem.get(key)
  return r && !r.deleted ? (r.value as T) : undefined
}
export function list<T>(prefix: string): Rec<T>[] {
  const out: Rec<T>[] = []
  for (const r of mem.values()) if (!r.deleted && r.key.startsWith(prefix)) out.push(r as Rec<T>)
  return out.sort((a, b) => b.updatedAt - a.updatedAt)
}
export function set(key: string, value: unknown) {
  const r: Rec = { key, value, updatedAt: Date.now() }
  mem.set(key, r); persist([r]); emit()
}
export function remove(key: string) {
  if (!mem.has(key)) return
  const r: Rec = { key, value: null, updatedAt: Date.now(), deleted: true }
  mem.set(key, r); persist([r]); emit()
}
export const snapshot = (): Rec[] => [...mem.values()]
export function apply(rs: Rec[]) { rs.forEach((r) => mem.set(r.key, r)); persist(rs); emit() }
export async function wipe() { await clearAll(); mem.clear(); emit() }

/** Lässt die Komponente bei jeder Datenänderung neu zeichnen. */
export function useStore() {
  useSyncExternalStore((f) => { subs.add(f); return () => { subs.delete(f) } }, () => version)
}
export function useValue<T>(key: string, fallback: T): [T, (v: T) => void] {
  useStore()
  return [get<T>(key) ?? fallback, (v) => set(key, v)]
}
