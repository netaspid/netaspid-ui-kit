import { createPattern } from './patterns/Pattern'
import { FulfillJournalView } from './patterns/views/FulfillJournal'

export type { FulfillJournalProps } from './patterns/views/FulfillJournal'

/** Route history / Warehouse and equipment. */
export const FulfillJournal = createPattern(FulfillJournalView)
