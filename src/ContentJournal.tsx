import { createPattern } from './patterns/Pattern'
import { ContentJournalView } from './patterns/views/ContentJournal'

export type { ContentJournalProps } from './patterns/views/ContentJournal'

/** Route history / Editorial. */
export const ContentJournal = createPattern(ContentJournalView)
