import { createPattern } from './patterns/Pattern'
import { MealItemStepperView } from './patterns/views/MealItemStepper'

export type { MealItemStepperProps } from './patterns/views/MealItemStepper'

/** Number of seats / Delivery of food. */
export const MealItemStepper = createPattern(MealItemStepperView)
