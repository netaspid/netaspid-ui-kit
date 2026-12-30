import { createPattern } from './patterns/Pattern'
import { SprintChecklistView } from './patterns/views/SprintChecklist'

export type { SprintChecklistProps } from './patterns/views/SprintChecklist'

/** Completeness check / Team resources. */
export const SprintChecklist = createPattern(SprintChecklistView)
