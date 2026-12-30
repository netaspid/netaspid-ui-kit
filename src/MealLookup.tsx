import { createPattern } from './patterns/Pattern'
import { MealLookupView } from './patterns/views/MealLookup'

export type { MealLookupProps } from './patterns/views/MealLookup'

/** Item lookup / Delivery of food. */
export const MealLookup = createPattern(MealLookupView)
