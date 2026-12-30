import { createPattern } from './patterns/Pattern'
import { DesignJournalView } from './patterns/views/DesignJournal'

export type { DesignJournalProps } from './patterns/views/DesignJournal'

/** Route history / Designing. */
export const DesignJournal = createPattern(DesignJournalView)
