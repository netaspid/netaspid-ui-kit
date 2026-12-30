import { createPattern } from './patterns/Pattern'
import { MealStageFacetView } from './patterns/views/MealStageFacet'

export type { MealStageFacetProps } from './patterns/views/MealStageFacet'

/** Stage filter / Delivery of food. */
export const MealStageFacet = createPattern(MealStageFacetView)
