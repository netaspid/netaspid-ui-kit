import { createPattern } from './patterns/Pattern'
import { SprintJournalView } from './patterns/views/SprintJournal'

export type { SprintJournalProps } from './patterns/views/SprintJournal'

/** Route history / Team resources. */
export const SprintJournal = createPattern(SprintJournalView)
