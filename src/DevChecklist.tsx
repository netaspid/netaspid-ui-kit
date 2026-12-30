import { createPattern } from './patterns/Pattern'
import { DevChecklistView } from './patterns/views/DevChecklist'

export type { DevChecklistProps } from './patterns/views/DevChecklist'

/** Completeness check / Development of software. */
export const DevChecklist = createPattern(DevChecklistView)
