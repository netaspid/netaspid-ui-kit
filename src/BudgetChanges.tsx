import { createPattern } from './patterns/Pattern'
import { BudgetChangesView } from './patterns/views/BudgetChanges'

export type { BudgetChangesProps } from './patterns/views/BudgetChanges'

/** Change preview / Budget planning. */
export const BudgetChanges = createPattern(BudgetChangesView)
