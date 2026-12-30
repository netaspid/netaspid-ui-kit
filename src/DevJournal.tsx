import { createPattern } from './patterns/Pattern'
import { DevJournalView } from './patterns/views/DevJournal'

export type { DevJournalProps } from './patterns/views/DevJournal'

/** Route history / Development of software. */
export const DevJournal = createPattern(DevJournalView)
