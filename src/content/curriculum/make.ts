import type { Area, Binding, Topic } from '../types'
export const t = (id: string, title: string, points: string[], lessons?: string | string[]): Topic => ({ id, title, points, lessons: typeof lessons === 'string' ? [lessons] : lessons })
export const area = (id: string, title: string, hours: number | undefined, topics: Topic[], binding: Binding = 'pflicht', note?: string): Area => ({ id, title, hours, topics, binding, note })
