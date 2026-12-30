import { createPattern } from './patterns/Pattern'
import { WorkshopJournalView } from './patterns/views/WorkshopJournal'

export type { WorkshopJournalProps } from './patterns/views/WorkshopJournal'

/** Route history / Production. */
export const WorkshopJournal = createPattern(WorkshopJournalView)
