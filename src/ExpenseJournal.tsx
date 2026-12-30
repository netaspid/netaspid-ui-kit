import { createPattern } from './patterns/Pattern'
import { ExpenseJournalView } from './patterns/views/ExpenseJournal'

export type { ExpenseJournalProps } from './patterns/views/ExpenseJournal'

/** Route history / Advance reports. */
export const ExpenseJournal = createPattern(ExpenseJournalView)
