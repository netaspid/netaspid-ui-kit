import { createPattern } from './patterns/Pattern'
import { StreamJournalView } from './patterns/views/StreamJournal'

export type { StreamJournalProps } from './patterns/views/StreamJournal'

/** Route history / Streaming. */
export const StreamJournal = createPattern(StreamJournalView)
