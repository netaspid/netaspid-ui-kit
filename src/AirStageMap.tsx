import { createPattern } from './patterns/Pattern'
import { AirStageMapView } from './patterns/views/AirStageMap'

export type { AirStageMapProps } from './patterns/views/AirStageMap'

/** Transition matrix / Air quality. */
export const AirStageMap = createPattern(AirStageMapView)
