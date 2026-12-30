import { createPattern } from './patterns/Pattern'
import { MuseumJournalView } from './patterns/views/MuseumJournal'

export type { MuseumJournalProps } from './patterns/views/MuseumJournal'

/** Route history / Museum funds. */
export const MuseumJournal = createPattern(MuseumJournalView)
