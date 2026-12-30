import { createPattern } from './patterns/Pattern'
import { BudgetPairView } from './patterns/views/BudgetPair'

export type { BudgetPairProps } from './patterns/views/BudgetPair'

/** Record comparison / Budget planning. */
export const BudgetPair = createPattern(BudgetPairView)
