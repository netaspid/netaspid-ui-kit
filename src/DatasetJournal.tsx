import { createPattern } from './patterns/Pattern'
import { DatasetJournalView } from './patterns/views/DatasetJournal'

export type { DatasetJournalProps } from './patterns/views/DatasetJournal'

/** Route history / Data markup. */
export const DatasetJournal = createPattern(DatasetJournalView)
