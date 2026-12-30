import { createPattern } from './patterns/Pattern'
import { ExpenseRelationView } from './patterns/views/ExpenseRelation'

export type { ExpenseRelationProps } from './patterns/views/ExpenseRelation'

/** Related item / Advance reports. */
export const ExpenseRelation = createPattern(ExpenseRelationView)
