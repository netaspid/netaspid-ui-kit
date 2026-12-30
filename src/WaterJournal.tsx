import { createPattern } from './patterns/Pattern'
import { WaterJournalView } from './patterns/views/WaterJournal'

export type { WaterJournalProps } from './patterns/views/WaterJournal'

/** Route history / Water supply. */
export const WaterJournal = createPattern(WaterJournalView)
