import type { Rec } from './db'

export interface Backup { app: 'lumora'; format: 1; exportedAt: string; records: Rec[] }

export const makeBackup = (records: Rec[]): Backup => ({
  app: 'lumora', format: 1, exportedAt: new Date().toISOString(), records,
})

export function parseBackup(text: string): Backup {
  let d: unknown
  try { d = JSON.parse(text) } catch { throw new Error('Die Datei ist kein gültiges Lumora-Backup (kein JSON).') }
  const b = d as Partial<Backup>
  if (b?.app !== 'lumora' || !Array.isArray(b.records)) throw new Error('Die Datei stammt nicht aus Lumora.')
  if (b.format !== 1) throw new Error('Das Backup stammt aus einer neueren Lumora-Version. Aktualisiere zuerst die App.')
  for (const r of b.records) {
    if (typeof r?.key !== 'string' || typeof r.updatedAt !== 'number') throw new Error('Das Backup ist beschädigt.')
  }
  return b as Backup
}

/** Abgleich: Pro Eintrag gewinnt die jüngere Änderung. Liefert nur, was lokal zu übernehmen ist. */
export function mergeRecords(local: Rec[], incoming: Rec[]): Rec[] {
  const have = new Map(local.map((r) => [r.key, r.updatedAt]))
  return incoming.filter((r) => r.updatedAt > (have.get(r.key) ?? -1))
}
