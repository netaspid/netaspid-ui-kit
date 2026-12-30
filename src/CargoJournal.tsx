import { createPattern } from './patterns/Pattern'
import { CargoJournalView } from './patterns/views/CargoJournal'

export type { CargoJournalProps } from './patterns/views/CargoJournal'

/** Route history / Transportation. */
export const CargoJournal = createPattern(CargoJournalView)
