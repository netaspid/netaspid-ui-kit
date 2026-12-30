import { createPattern } from './patterns/Pattern'
import { ReturnsChecklistView } from './patterns/views/ReturnsChecklist'

export type { ReturnsChecklistProps } from './patterns/views/ReturnsChecklist'

/** Completeness check / Reverse logistics. */
export const ReturnsChecklist = createPattern(ReturnsChecklistView)
