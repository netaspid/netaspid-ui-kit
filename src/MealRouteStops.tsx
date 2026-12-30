import { createPattern } from './patterns/Pattern'
import { MealRouteStopsView } from './patterns/views/MealRouteStops'

export type { MealRouteStopsProps } from './patterns/views/MealRouteStops'

/** Pathway / Delivery of food. */
export const MealRouteStops = createPattern(MealRouteStopsView)
