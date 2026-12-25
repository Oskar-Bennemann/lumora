export type BlfId = 'deutsch' | 'englisch' | 'mathe'
export const BLF: Record<BlfId, { name: string; subject: 'deu' | 'eng' | 'mat'; date: string; retake: string; minutes?: number }> = {
  deutsch: { name: 'Deutsch', subject: 'deu', date: '2027-03-01', retake: '2027-03-15', minutes: 135 },
  englisch: { name: 'Englisch', subject: 'eng', date: '2027-03-03', retake: '2027-03-17' },
  mathe: { name: 'Mathematik', subject: 'mat', date: '2027-03-05', retake: '2027-03-20', minutes: 90 },
}
export const day = (iso: string) => { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d) }
/** Kalendertage von heute bis zum Datum, unabhängig von Uhrzeit und Zeitumstellung. */
export function daysUntil(iso: string, now = new Date()) {
  const t = day(iso)
  return Math.round((Date.UTC(t.getFullYear(), t.getMonth(), t.getDate()) - Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())) / 864e5)
}
export const long = (iso: string) => day(iso).toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' })
export const inDays = (n: number) => (n < 0 ? 'vorbei' : n === 0 ? 'heute' : n === 1 ? 'morgen' : `in ${n} Tagen`)
