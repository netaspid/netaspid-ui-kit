import { createPattern } from './patterns/Pattern'
import { SolarJournalView } from './patterns/views/SolarJournal'

export type { SolarJournalProps } from './patterns/views/SolarJournal'

/** Route history / Solar power. */
export const SolarJournal = createPattern(SolarJournalView)
