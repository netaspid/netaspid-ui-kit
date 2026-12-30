import { createPattern } from './patterns/Pattern'
import { EstateJournalView } from './patterns/views/EstateJournal'

export type { EstateJournalProps } from './patterns/views/EstateJournal'

/** Route history / Real estate. */
export const EstateJournal = createPattern(EstateJournalView)
