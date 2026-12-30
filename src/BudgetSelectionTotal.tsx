import { createPattern } from './patterns/Pattern'
import { BudgetSelectionTotalView } from './patterns/views/BudgetSelectionTotal'

export type { BudgetSelectionTotalProps } from './patterns/views/BudgetSelectionTotal'

/** Selection total / Budget planning. */
export const BudgetSelectionTotal = createPattern(BudgetSelectionTotalView)
