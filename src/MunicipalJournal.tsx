import { createPattern } from './patterns/Pattern'
import { MunicipalJournalView } from './patterns/views/MunicipalJournal'

export type { MunicipalJournalProps } from './patterns/views/MunicipalJournal'

/** Route history / Urban services. */
export const MunicipalJournal = createPattern(MunicipalJournalView)
