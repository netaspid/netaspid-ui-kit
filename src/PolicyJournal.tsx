import { createPattern } from './patterns/Pattern'
import { PolicyJournalView } from './patterns/views/PolicyJournal'

export type { PolicyJournalProps } from './patterns/views/PolicyJournal'

/** Route history / Insurance. */
export const PolicyJournal = createPattern(PolicyJournalView)
