import { createPattern } from './patterns/Pattern'
import { BudgetCapacitySegmentsView } from './patterns/views/BudgetCapacitySegments'

export type { BudgetCapacitySegmentsProps } from './patterns/views/BudgetCapacitySegments'

/** Structure / Budget planning. */
export const BudgetCapacitySegments = createPattern(BudgetCapacitySegmentsView)
