import { createPattern } from './patterns/Pattern'
import { PrintJournalView } from './patterns/views/PrintJournal'

export type { PrintJournalProps } from './patterns/views/PrintJournal'

/** Route history / Printing. */
export const PrintJournal = createPattern(PrintJournalView)
