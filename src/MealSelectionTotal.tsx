import { createPattern } from './patterns/Pattern'
import { MealSelectionTotalView } from './patterns/views/MealSelectionTotal'

export type { MealSelectionTotalProps } from './patterns/views/MealSelectionTotal'

/** Selection total / Delivery of food. */
export const MealSelectionTotal = createPattern(MealSelectionTotalView)
