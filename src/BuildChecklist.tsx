import { createPattern } from './patterns/Pattern'
import { BuildChecklistView } from './patterns/views/BuildChecklist'

export type { BuildChecklistProps } from './patterns/views/BuildChecklist'

/** Completeness check / Assembling systems. */
export const BuildChecklist = createPattern(BuildChecklistView)
