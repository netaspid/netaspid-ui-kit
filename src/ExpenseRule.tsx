import { createPattern } from './patterns/Pattern'
import { ExpenseRuleView } from './patterns/views/ExpenseRule'

export type { ExpenseRuleProps } from './patterns/views/ExpenseRule'

/** Selection rule / Advance reports. */
export const ExpenseRule = createPattern(ExpenseRuleView)
