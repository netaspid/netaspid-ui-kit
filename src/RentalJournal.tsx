import { createPattern } from './patterns/Pattern'
import { RentalJournalView } from './patterns/views/RentalJournal'

export type { RentalJournalProps } from './patterns/views/RentalJournal'

/** Route history / Rental of equipment. */
export const RentalJournal = createPattern(RentalJournalView)
