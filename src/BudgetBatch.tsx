import { createPattern } from './patterns/Pattern'
import { BudgetBatchView } from './patterns/views/BudgetBatch'

export type { BudgetBatchProps } from './patterns/views/BudgetBatch'

/** Batch operation / Budget planning. */
export const BudgetBatch = createPattern(BudgetBatchView)
