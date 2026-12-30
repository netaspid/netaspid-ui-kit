import { createPattern } from './patterns/Pattern'
import { ExpenseChangesView } from './patterns/views/ExpenseChanges'

export type { ExpenseChangesProps } from './patterns/views/ExpenseChanges'

/** Change preview / Advance reports. */
export const ExpenseChanges = createPattern(ExpenseChangesView)
