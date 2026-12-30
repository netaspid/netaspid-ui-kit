import { createPattern } from './patterns/Pattern'
import { SportJournalView } from './patterns/views/SportJournal'

export type { SportJournalProps } from './patterns/views/SportJournal'

/** Route history / Sports clubs. */
export const SportJournal = createPattern(SportJournalView)
