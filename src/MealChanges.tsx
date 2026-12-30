import { createPattern } from './patterns/Pattern'
import { MealChangesView } from './patterns/views/MealChanges'

export type { MealChangesProps } from './patterns/views/MealChanges'

/** Change preview / Delivery of food. */
export const MealChanges = createPattern(MealChangesView)
