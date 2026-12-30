import { createPattern } from './patterns/Pattern'
import { MealSignalView } from './patterns/views/MealSignal'

export type { MealSignalProps } from './patterns/views/MealSignal'

/** Analytics dashboard / Delivery of food. */
export const MealSignal = createPattern(MealSignalView)
