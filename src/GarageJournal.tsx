import { createPattern } from './patterns/Pattern'
import { GarageJournalView } from './patterns/views/GarageJournal'

export type { GarageJournalProps } from './patterns/views/GarageJournal'

/** Route history / Autoservice. */
export const GarageJournal = createPattern(GarageJournalView)
