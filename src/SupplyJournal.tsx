import { createPattern } from './patterns/Pattern'
import { SupplyJournalView } from './patterns/views/SupplyJournal'

export type { SupplyJournalProps } from './patterns/views/SupplyJournal'

/** Route history / Procurement. */
export const SupplyJournal = createPattern(SupplyJournalView)
