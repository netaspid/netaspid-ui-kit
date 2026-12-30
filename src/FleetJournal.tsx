import { createPattern } from './patterns/Pattern'
import { FleetJournalView } from './patterns/views/FleetJournal'

export type { FleetJournalProps } from './patterns/views/FleetJournal'

/** Route history / Fleet management. */
export const FleetJournal = createPattern(FleetJournalView)
