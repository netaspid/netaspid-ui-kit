import { createPattern } from './patterns/Pattern'
import { PrintChecklistView } from './patterns/views/PrintChecklist'

export type { PrintChecklistProps } from './patterns/views/PrintChecklist'

/** Completeness check / Printing. */
export const PrintChecklist = createPattern(PrintChecklistView)
