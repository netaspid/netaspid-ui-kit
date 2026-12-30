import { createPattern } from './patterns/Pattern'
import { SupportChecklistView } from './patterns/views/SupportChecklist'

export type { SupportChecklistProps } from './patterns/views/SupportChecklist'

/** Completeness check / Support. */
export const SupportChecklist = createPattern(SupportChecklistView)
