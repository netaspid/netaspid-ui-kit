import { createPattern } from './patterns/Pattern'
import { BudgetShareView } from './patterns/views/BudgetShare'

export type { BudgetShareProps } from './patterns/views/BudgetShare'

/** Metric breakdown / Budget planning. */
export const BudgetShare = createPattern(BudgetShareView)
