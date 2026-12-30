import { createPattern } from './patterns/Pattern'
import { LibraryJournalView } from './patterns/views/LibraryJournal'

export type { LibraryJournalProps } from './patterns/views/LibraryJournal'

/** Route history / Library. */
export const LibraryJournal = createPattern(LibraryJournalView)
