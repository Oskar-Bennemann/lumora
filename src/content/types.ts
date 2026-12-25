export type SubjectId = 'bio' | 'che' | 'phy' | 'mat' | 'deu' | 'eng' | 'lat' | 'ges' | 'geo' | 'grw' | 'inf' | 'spo'

/** Pflicht = verbindlicher Lernbereich, wahl = Wahlbereich, grundlage = Vorwissen früherer Klassen. */
export type Binding = 'pflicht' | 'wahl' | 'grundlage'
export interface Topic {
  id: string
  title: string
  /** Kurzfassung des Lehrplanpunkts in eigenen Worten. */
  points: string[]
  /** Lektionen (Dateiname ohne .md), die diesen Punkt behandeln. */
  lessons?: string[]
}
export interface Area { id: string; title: string; hours?: number; binding: Binding; topics: Topic[]; note?: string }
export interface Subject {
  id: SubjectId
  name: string
  short: string
  group: string
  tagline: string
  source: string
  areas: Area[]
}

export interface LessonMeta {
  id: string
  subject: SubjectId
  title: string
  summary: string
  minutes: number
  tags: string[]
  sources: string[]
  /** BLF-Prüfung, für die die Lektion relevant ist. */
  blf?: 'deutsch' | 'englisch' | 'mathe'
  order: number
  /** Datum der unabhängigen fachlichen Gegenprüfung. */
  checked?: string
  /** Enthält mindestens ein Modell oder eine Simulation. */
  interactive: boolean
  /** Lehrplanbezug als lesbarer Text. */
  lehrplan: string
}
