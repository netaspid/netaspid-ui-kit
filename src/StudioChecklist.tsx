import { createPattern } from './patterns/Pattern'
import { StudioChecklistView } from './patterns/views/StudioChecklist'

export type { StudioChecklistProps } from './patterns/views/StudioChecklist'

/** Completeness check / Photo studios. */
export const StudioChecklist = createPattern(StudioChecklistView)
