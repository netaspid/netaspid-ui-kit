import { createPattern } from './patterns/Pattern'
import { MealDragHandleView } from './patterns/views/MealDragHandle'

export type { MealDragHandleProps } from './patterns/views/MealDragHandle'

/** Stops / Delivery of food. */
export const MealDragHandle = createPattern(MealDragHandleView)
