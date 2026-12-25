import type { Subject, SubjectId } from '../types'
import { science } from './science'
import { languages } from './languages'
import { society } from './society'

export const subjects: Subject[] = [...science, ...languages, ...society]
export const subject = (id: string) => subjects.find((s) => s.id === (id as SubjectId))
