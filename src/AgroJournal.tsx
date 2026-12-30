import { createPattern } from './patterns/Pattern'
import { AgroJournalView } from './patterns/views/AgroJournal'

export type { AgroJournalProps } from './patterns/views/AgroJournal'

/** Route history / Greenhouses. */
export const AgroJournal = createPattern(AgroJournalView)
