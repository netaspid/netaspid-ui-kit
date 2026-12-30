import { createPattern } from './patterns/Pattern'
import { BudgetLookupView } from './patterns/views/BudgetLookup'

export type { BudgetLookupProps } from './patterns/views/BudgetLookup'

/** Item lookup / Budget planning. */
export const BudgetLookup = createPattern(BudgetLookupView)
