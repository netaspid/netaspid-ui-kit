import { createPattern } from './patterns/Pattern'
import { MealMetricView } from './patterns/views/MealMetric'

export type { MealMetricProps } from './patterns/views/MealMetric'

/** Period indicator / Delivery of food. */
export const MealMetric = createPattern(MealMetricView)
