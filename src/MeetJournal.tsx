import { createPattern } from './patterns/Pattern'
import { MeetJournalView } from './patterns/views/MeetJournal'

export type { MeetJournalProps } from './patterns/views/MeetJournal'

/** Route history / Negotiating. */
export const MeetJournal = createPattern(MeetJournalView)
