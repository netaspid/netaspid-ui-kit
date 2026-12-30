import { createPattern } from './patterns/Pattern'
import { GridJournalView } from './patterns/views/GridJournal'

export type { GridJournalProps } from './patterns/views/GridJournal'

/** Route history / The power grid. */
export const GridJournal = createPattern(GridJournalView)
