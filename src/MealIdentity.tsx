import { createPattern } from './patterns/Pattern'
import { MealIdentityView } from './patterns/views/MealIdentity'

export type { MealIdentityProps } from './patterns/views/MealIdentity'

/** Item details / Delivery of food. */
export const MealIdentity = createPattern(MealIdentityView)
