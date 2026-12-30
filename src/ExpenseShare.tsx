import { createPattern } from './patterns/Pattern'
import { ExpenseShareView } from './patterns/views/ExpenseShare'

export type { ExpenseShareProps } from './patterns/views/ExpenseShare'

/** Metric breakdown / Advance reports. */
export const ExpenseShare = createPattern(ExpenseShareView)
