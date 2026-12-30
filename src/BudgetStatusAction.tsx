import { createPattern } from './patterns/Pattern'
import { BudgetStatusActionView } from './patterns/views/BudgetStatusAction'

export type { BudgetStatusActionProps } from './patterns/views/BudgetStatusAction'

/** Status action / Budget planning. */
export const BudgetStatusAction = createPattern(BudgetStatusActionView)
