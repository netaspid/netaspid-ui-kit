import { createPattern } from './patterns/Pattern'
import { MealPairView } from './patterns/views/MealPair'

export type { MealPairProps } from './patterns/views/MealPair'

/** Record comparison / Delivery of food. */
export const MealPair = createPattern(MealPairView)
