import { createPattern } from './patterns/Pattern'
import { LocaleJournalView } from './patterns/views/LocaleJournal'

export type { LocaleJournalProps } from './patterns/views/LocaleJournal'

/** Route history / Translations. */
export const LocaleJournal = createPattern(LocaleJournalView)
