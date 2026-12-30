import { createPattern } from './patterns/Pattern'
import { BudgetIdentityView } from './patterns/views/BudgetIdentity'

export type { BudgetIdentityProps } from './patterns/views/BudgetIdentity'

/** Item details / Budget planning. */
export const BudgetIdentity = createPattern(BudgetIdentityView)
