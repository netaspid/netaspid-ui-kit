import { createPattern } from './patterns/Pattern'
import { ReturnsJournalView } from './patterns/views/ReturnsJournal'

export type { ReturnsJournalProps } from './patterns/views/ReturnsJournal'

/** Route history / Reverse logistics. */
export const ReturnsJournal = createPattern(ReturnsJournalView)
