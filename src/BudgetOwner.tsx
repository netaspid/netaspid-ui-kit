import { createPattern } from './patterns/Pattern'
import { BudgetOwnerView } from './patterns/views/BudgetOwner'

export type { BudgetOwnerProps } from './patterns/views/BudgetOwner'

/** Assignee selection / Budget planning. */
export const BudgetOwner = createPattern(BudgetOwnerView)
