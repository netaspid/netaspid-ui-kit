import { createPattern } from './patterns/Pattern'
import { AirJournalView } from './patterns/views/AirJournal'

export type { AirJournalProps } from './patterns/views/AirJournal'

/** Route history / Air quality. */
export const AirJournal = createPattern(AirJournalView)
