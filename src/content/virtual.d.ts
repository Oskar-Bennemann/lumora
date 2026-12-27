declare module 'virtual:vorlesen' {
  /** Je Lektion: Prüfsumme und Länge der Aufnahme. load() liefert Startzeit und Prüfsumme jedes Absatzes. */
  const pages: Record<string, { v: string; sec: number; load: () => Promise<{ at: number[]; h: string[] }> }>
  export default pages
}
declare module 'virtual:erklaert' {
  /** Je Lektion: Prüfsumme, Länge in Sekunden, Startzeit jedes Absatzes */
  const info: Record<string, { v: string; sec: number; at: number[] }>
  export default info
}
declare module 'virtual:lesson-meta' {
  const list: import('./types').LessonMeta[]
  export default list
}
