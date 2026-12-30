import { createPattern } from './patterns/Pattern'
import { RailStageMapView } from './patterns/views/RailStageMap'

export type { RailStageMapProps } from './patterns/views/RailStageMap'

/** Transition matrix / The railway. */
export const RailStageMap = createPattern(RailStageMapView)
