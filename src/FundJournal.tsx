import { createPattern } from './patterns/Pattern'
import { FundJournalView } from './patterns/views/FundJournal'

export type { FundJournalProps } from './patterns/views/FundJournal'

/** Route history / Charity. */
export const FundJournal = createPattern(FundJournalView)
