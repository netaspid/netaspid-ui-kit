import { createPattern } from './patterns/Pattern'
import { BudgetThresholdView } from './patterns/views/BudgetThreshold'

export type { BudgetThresholdProps } from './patterns/views/BudgetThreshold'

/** Threshold check / Budget planning. */
export const BudgetThreshold = createPattern(BudgetThresholdView)
