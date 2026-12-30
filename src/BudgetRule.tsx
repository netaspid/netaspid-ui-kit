import { createPattern } from './patterns/Pattern'
import { BudgetRuleView } from './patterns/views/BudgetRule'

export type { BudgetRuleProps } from './patterns/views/BudgetRule'

/** Selection rule / Budget planning. */
export const BudgetRule = createPattern(BudgetRuleView)
