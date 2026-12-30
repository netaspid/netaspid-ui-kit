import { createPattern } from './patterns/Pattern'
import { VenueJournalView } from './patterns/views/VenueJournal'

export type { VenueJournalProps } from './patterns/views/VenueJournal'

/** Route history / Tickets and events. */
export const VenueJournal = createPattern(VenueJournalView)
