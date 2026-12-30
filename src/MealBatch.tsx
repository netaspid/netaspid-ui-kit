import { createPattern } from './patterns/Pattern'
import { MealBatchView } from './patterns/views/MealBatch'

export type { MealBatchProps } from './patterns/views/MealBatch'

/** Batch operation / Delivery of food. */
export const MealBatch = createPattern(MealBatchView)
