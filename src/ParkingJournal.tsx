import { createPattern } from './patterns/Pattern'
import { ParkingJournalView } from './patterns/views/ParkingJournal'

export type { ParkingJournalProps } from './patterns/views/ParkingJournal'

/** Route history / Parking. */
export const ParkingJournal = createPattern(ParkingJournalView)
