import { createPattern } from './patterns/Pattern'
import { SportChecklistView } from './patterns/views/SportChecklist'

export type { SportChecklistProps } from './patterns/views/SportChecklist'

/** Completeness check / Sports clubs. */
export const SportChecklist = createPattern(SportChecklistView)
