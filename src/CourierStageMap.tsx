import { createPattern } from './patterns/Pattern'
import { CourierStageMapView } from './patterns/views/CourierStageMap'

export type { CourierStageMapProps } from './patterns/views/CourierStageMap'

/** Transition matrix / Courier delivery. */
export const CourierStageMap = createPattern(CourierStageMapView)
