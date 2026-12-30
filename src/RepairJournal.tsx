import { createPattern } from './patterns/Pattern'
import { RepairJournalView } from './patterns/views/RepairJournal'

export type { RepairJournalProps } from './patterns/views/RepairJournal'

/** Route history / Repair of machinery. */
export const RepairJournal = createPattern(RepairJournalView)
