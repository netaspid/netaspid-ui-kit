import { createPattern } from './patterns/Pattern'
import { StudioJournalView } from './patterns/views/StudioJournal'

export type { StudioJournalProps } from './patterns/views/StudioJournal'

/** Route history / Photo studios. */
export const StudioJournal = createPattern(StudioJournalView)
