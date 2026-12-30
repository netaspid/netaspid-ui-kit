import { createPattern } from './patterns/Pattern'
import { MealRouteTraceView } from './patterns/views/MealRouteTrace'

export type { MealRouteTraceProps } from './patterns/views/MealRouteTrace'

/** Map / Delivery of food. */
export const MealRouteTrace = createPattern(MealRouteTraceView)
