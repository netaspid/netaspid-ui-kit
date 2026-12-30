import { createPattern } from './patterns/Pattern'
import { BudgetRelationView } from './patterns/views/BudgetRelation'

export type { BudgetRelationProps } from './patterns/views/BudgetRelation'

/** Related item / Budget planning. */
export const BudgetRelation = createPattern(BudgetRelationView)
