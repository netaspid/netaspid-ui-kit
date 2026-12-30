import { createPattern } from './patterns/Pattern'
import { MealRuleView } from './patterns/views/MealRule'

export type { MealRuleProps } from './patterns/views/MealRule'

/** Selection rule / Delivery of food. */
export const MealRule = createPattern(MealRuleView)
