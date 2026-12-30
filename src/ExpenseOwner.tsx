import { createPattern } from './patterns/Pattern'
import { ExpenseOwnerView } from './patterns/views/ExpenseOwner'

export type { ExpenseOwnerProps } from './patterns/views/ExpenseOwner'

/** Assignee selection / Advance reports. */
export const ExpenseOwner = createPattern(ExpenseOwnerView)
