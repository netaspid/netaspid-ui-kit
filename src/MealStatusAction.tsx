import { createPattern } from './patterns/Pattern'
import { MealStatusActionView } from './patterns/views/MealStatusAction'

export type { MealStatusActionProps } from './patterns/views/MealStatusAction'

/** Status action / Delivery of food. */
export const MealStatusAction = createPattern(MealStatusActionView)
