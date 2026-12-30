import { createPattern } from './patterns/Pattern'
import { MoveJournalView } from './patterns/views/MoveJournal'

export type { MoveJournalProps } from './patterns/views/MoveJournal'

/** Route history / Relocations. */
export const MoveJournal = createPattern(MoveJournalView)
