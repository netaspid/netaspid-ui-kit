import { createPattern } from './patterns/Pattern'
import { MealProjectionView } from './patterns/views/MealProjection'

export type { MealProjectionProps } from './patterns/views/MealProjection'

/** Period forecast / Delivery of food. */
export const MealProjection = createPattern(MealProjectionView)
