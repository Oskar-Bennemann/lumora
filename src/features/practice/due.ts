import { lessonMeta } from '../../content/library'
import { list } from '../../storage/store'
import { isDue, type CardState } from './schedule'

export const dueCount = () => list<CardState>('card:').filter((r) => isDue(r.value) && lessonMeta(r.key.slice(5).split('/')[0])).length
