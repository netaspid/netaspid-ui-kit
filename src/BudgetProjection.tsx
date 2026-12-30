import { createPattern } from './patterns/Pattern'
import { BudgetProjectionView } from './patterns/views/BudgetProjection'

export type { BudgetProjectionProps } from './patterns/views/BudgetProjection'

/** Period forecast / Budget planning. */
export const BudgetProjection = createPattern(BudgetProjectionView)
