import { createPattern } from './patterns/Pattern'
import { MealThresholdView } from './patterns/views/MealThreshold'

export type { MealThresholdProps } from './patterns/views/MealThreshold'

/** Threshold check / Delivery of food. */
export const MealThreshold = createPattern(MealThresholdView)
