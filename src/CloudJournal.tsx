import { createPattern } from './patterns/Pattern'
import { CloudJournalView } from './patterns/views/CloudJournal'

export type { CloudJournalProps } from './patterns/views/CloudJournal'

/** Route history / Cloud resources. */
export const CloudJournal = createPattern(CloudJournalView)
