import { createPattern } from './patterns/Pattern'
import { ExpenseChecklistView } from './patterns/views/ExpenseChecklist'

export type { ExpenseChecklistProps } from './patterns/views/ExpenseChecklist'

/** Completeness check / Advance reports. */
export const ExpenseChecklist = createPattern(ExpenseChecklistView)
