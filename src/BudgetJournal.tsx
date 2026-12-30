import { createPattern } from './patterns/Pattern'
import { BudgetJournalView } from './patterns/views/BudgetJournal'

export type { BudgetJournalProps } from './patterns/views/BudgetJournal'

/** Route history / Budget planning. */
export const BudgetJournal = createPattern(BudgetJournalView)
