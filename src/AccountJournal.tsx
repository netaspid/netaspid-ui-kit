import { createPattern } from './patterns/Pattern'
import { AccountJournalView } from './patterns/views/AccountJournal'

export type { AccountJournalProps } from './patterns/views/AccountJournal'

/** Route history / Banking. */
export const AccountJournal = createPattern(AccountJournalView)
