import { createPattern } from './patterns/Pattern'
import { HotelJournalView } from './patterns/views/HotelJournal'

export type { HotelJournalProps } from './patterns/views/HotelJournal'

/** Route history / Hotels. */
export const HotelJournal = createPattern(HotelJournalView)
