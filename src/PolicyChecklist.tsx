import { createPattern } from './patterns/Pattern'
import { PolicyChecklistView } from './patterns/views/PolicyChecklist'

export type { PolicyChecklistProps } from './patterns/views/PolicyChecklist'

/** Completeness check / Insurance. */
export const PolicyChecklist = createPattern(PolicyChecklistView)
