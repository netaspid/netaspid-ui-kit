import { createPattern } from './patterns/Pattern'
import { MealChecklistView } from './patterns/views/MealChecklist'

export type { MealChecklistProps } from './patterns/views/MealChecklist'

/** Completeness check / Delivery of food. */
export const MealChecklist = createPattern(MealChecklistView)
