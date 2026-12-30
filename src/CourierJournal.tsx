import { createPattern } from './patterns/Pattern'
import { CourierJournalView } from './patterns/views/CourierJournal'

export type { CourierJournalProps } from './patterns/views/CourierJournal'

/** Route history / Courier delivery. */
export const CourierJournal = createPattern(CourierJournalView)
