import { createPattern } from './patterns/Pattern'
import { SupportJournalView } from './patterns/views/SupportJournal'

export type { SupportJournalProps } from './patterns/views/SupportJournal'

/** Route history / Support. */
export const SupportJournal = createPattern(SupportJournalView)
