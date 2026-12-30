import { createPattern } from './patterns/Pattern'
import { TowerJournalView } from './patterns/views/TowerJournal'

export type { TowerJournalProps } from './patterns/views/TowerJournal'

/** Route history / Telecom. */
export const TowerJournal = createPattern(TowerJournalView)
