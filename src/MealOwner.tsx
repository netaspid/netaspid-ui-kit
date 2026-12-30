import { createPattern } from './patterns/Pattern'
import { MealOwnerView } from './patterns/views/MealOwner'

export type { MealOwnerProps } from './patterns/views/MealOwner'

/** Assignee selection / Delivery of food. */
export const MealOwner = createPattern(MealOwnerView)
