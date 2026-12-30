import { createPattern } from './patterns/Pattern'
import { PortJournalView } from './patterns/views/PortJournal'

export type { PortJournalProps } from './patterns/views/PortJournal'

/** Route history / Maritime logistics. */
export const PortJournal = createPattern(PortJournalView)
