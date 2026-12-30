import { createPattern } from './patterns/Pattern'
import { MealStageMapView } from './patterns/views/MealStageMap'

export type { MealStageMapProps } from './patterns/views/MealStageMap'

/** Transition matrix / Delivery of food. */
export const MealStageMap = createPattern(MealStageMapView)
