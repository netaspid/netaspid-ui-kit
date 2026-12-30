import { createPattern } from './patterns/Pattern'
import { SalonJournalView } from './patterns/views/SalonJournal'

export type { SalonJournalProps } from './patterns/views/SalonJournal'

/** Route history / Salons and services. */
export const SalonJournal = createPattern(SalonJournalView)
