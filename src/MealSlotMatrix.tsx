import { createPattern } from './patterns/Pattern'
import { MealSlotMatrixView } from './patterns/views/MealSlotMatrix'

export type { MealSlotMatrixProps } from './patterns/views/MealSlotMatrix'

/** Placement / Delivery of food. */
export const MealSlotMatrix = createPattern(MealSlotMatrixView)
