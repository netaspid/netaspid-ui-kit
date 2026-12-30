import { createPattern } from './patterns/Pattern'
import { FieldJournalView } from './patterns/views/FieldJournal'

export type { FieldJournalProps } from './patterns/views/FieldJournal'

/** Route history / On-site service. */
export const FieldJournal = createPattern(FieldJournalView)
