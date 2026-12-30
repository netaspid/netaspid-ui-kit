import { createPattern } from './patterns/Pattern'
import { TableJournalView } from './patterns/views/TableJournal'

export type { TableJournalProps } from './patterns/views/TableJournal'

/** Route history / Restaurant. */
export const TableJournal = createPattern(TableJournalView)
