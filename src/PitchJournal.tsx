import { createPattern } from './patterns/Pattern'
import { PitchJournalView } from './patterns/views/PitchJournal'

export type { PitchJournalProps } from './patterns/views/PitchJournal'

/** Route history / Advertising agency. */
export const PitchJournal = createPattern(PitchJournalView)
