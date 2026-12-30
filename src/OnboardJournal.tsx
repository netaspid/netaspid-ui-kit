import { createPattern } from './patterns/Pattern'
import { OnboardJournalView } from './patterns/views/OnboardJournal'

export type { OnboardJournalProps } from './patterns/views/OnboardJournal'

/** Route history / Staff adaptation. */
export const OnboardJournal = createPattern(OnboardJournalView)
