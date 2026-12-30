import { createPattern } from './patterns/Pattern'
import { AuthorJournalView } from './patterns/views/AuthorJournal'

export type { AuthorJournalProps } from './patterns/views/AuthorJournal'

/** Route history / Publisher. */
export const AuthorJournal = createPattern(AuthorJournalView)
