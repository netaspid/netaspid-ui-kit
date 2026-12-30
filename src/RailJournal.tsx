import { createPattern } from './patterns/Pattern'
import { RailJournalView } from './patterns/views/RailJournal'

export type { RailJournalProps } from './patterns/views/RailJournal'

/** Route history / The railway. */
export const RailJournal = createPattern(RailJournalView)
