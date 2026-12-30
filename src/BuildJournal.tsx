import { createPattern } from './patterns/Pattern'
import { BuildJournalView } from './patterns/views/BuildJournal'

export type { BuildJournalProps } from './patterns/views/BuildJournal'

/** Route history / Assembling systems. */
export const BuildJournal = createPattern(BuildJournalView)
