import { createPattern } from './patterns/Pattern'
import { MediaJournalView } from './patterns/views/MediaJournal'

export type { MediaJournalProps } from './patterns/views/MediaJournal'

/** Route history / Media planning. */
export const MediaJournal = createPattern(MediaJournalView)
