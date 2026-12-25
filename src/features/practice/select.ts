import { plainText, type Task } from '../../content/parse'

// Aufgaben, die sich auf einen Text oder ein Modell der Lektion beziehen, sind einzeln nicht lösbar.
const BOUND = /\boben\b|aus dem Beispiel|Kleine Fabel|vorigen Aufgabe|Lektion|Abschnitt|Modell|Simulation|Zeile|\bZ\. ?\d|\blines?\b|\btext\b|(im|den|dem|des|der|Der|Dieser|diesen|diesem) (Text|Gedicht|Szene|Auszug|Rede|Hörtext)/i
export const standalone = (t: Task) => !BOUND.test([...t.question, ...(t.answer.kind === 'offen' ? [] : t.hint)].map(plainText).join(' '))

/** Lektionen, deren Aufgaben fast alle an einem Lese- oder Hörtext hängen. */
export const TEXT_LESSONS = new Set(['eng-listening', 'eng-reading', 'eng-literature', 'deu-text-erschliessen', 'deu-interpretation', 'deu-material'])
