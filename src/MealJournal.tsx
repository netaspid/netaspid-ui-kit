import { createPattern } from './patterns/Pattern'
import { MealJournalView } from './patterns/views/MealJournal'

export type { MealJournalProps } from './patterns/views/MealJournal'

/** Route history / Delivery of food. */
export const MealJournal = createPattern(MealJournalView)
