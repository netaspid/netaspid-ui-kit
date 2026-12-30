import { createPattern } from './patterns/Pattern'
import { MealShareView } from './patterns/views/MealShare'

export type { MealShareProps } from './patterns/views/MealShare'

/** Metric breakdown / Delivery of food. */
export const MealShare = createPattern(MealShareView)
