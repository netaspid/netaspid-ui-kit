import { createPattern } from './patterns/Pattern'
import { BudgetChecklistView } from './patterns/views/BudgetChecklist'

export type { BudgetChecklistProps } from './patterns/views/BudgetChecklist'

/** Completeness check / Budget planning. */
export const BudgetChecklist = createPattern(BudgetChecklistView)
