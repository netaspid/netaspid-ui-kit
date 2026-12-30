import { createPattern } from './patterns/Pattern'
import { GrantJournalView } from './patterns/views/GrantJournal'

export type { GrantJournalProps } from './patterns/views/GrantJournal'

/** Route history / Grants. */
export const GrantJournal = createPattern(GrantJournalView)
