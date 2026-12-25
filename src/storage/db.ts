/** Kleine IndexedDB-Schicht: ein Store mit versionierten Einträgen (Schlüssel, Wert, Änderungszeit). */
export interface Rec<T = unknown> {
  key: string
  value: T
  updatedAt: number
  /** Löschungen bleiben als Markierung erhalten, damit sie beim Abgleich zwischen Geräten gelten. */
  deleted?: boolean
}
const DB = 'lumora'
const STORE = 'records'
let dbp: Promise<IDBDatabase> | null = null

function open(): Promise<IDBDatabase> {
  dbp ??= new Promise((res, rej) => {
    const r = indexedDB.open(DB, 1)
    r.onupgradeneeded = () => r.result.createObjectStore(STORE, { keyPath: 'key' })
    r.onsuccess = () => {
      r.result.onclose = () => { dbp = null }
      res(r.result)
    }
    r.onerror = () => { dbp = null; rej(r.error) }
  })
  return dbp
}
async function tx<T>(mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest<T> | void): Promise<T> {
  const db = await open()
  return new Promise((res, rej) => {
    const t = db.transaction(STORE, mode)
    const req = fn(t.objectStore(STORE))
    if (mode === 'readwrite') t.commit?.() // sofort abschließen, damit auch schnelles Schließen nichts verliert
    t.oncomplete = () => res(req ? req.result : (undefined as T))
    t.onerror = t.onabort = () => rej(t.error)
  })
}
export const readAll = () => tx<Rec[]>('readonly', (s) => s.getAll() as IDBRequest<Rec[]>)
export const writeMany = (rs: Rec[]) => tx<void>('readwrite', (s) => { rs.forEach((r) => s.put(r)) })
export const clearAll = () => tx<void>('readwrite', (s) => { s.clear() })
