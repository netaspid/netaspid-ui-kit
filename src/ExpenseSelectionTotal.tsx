import { createPattern } from './patterns/Pattern'
import { ExpenseSelectionTotalView } from './patterns/views/ExpenseSelectionTotal'

export type { ExpenseSelectionTotalProps } from './patterns/views/ExpenseSelectionTotal'

/** Selection total / Advance reports. */
export const ExpenseSelectionTotal = createPattern(ExpenseSelectionTotalView)
