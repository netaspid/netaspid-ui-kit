import { createPattern } from './patterns/Pattern'
import { MealRelationView } from './patterns/views/MealRelation'

export type { MealRelationProps } from './patterns/views/MealRelation'

/** Related item / Delivery of food. */
export const MealRelation = createPattern(MealRelationView)
