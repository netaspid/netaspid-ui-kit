import { createPattern } from './patterns/Pattern'
import { SolarStageMapView } from './patterns/views/SolarStageMap'

export type { SolarStageMapProps } from './patterns/views/SolarStageMap'

/** Transition matrix / Solar power. */
export const SolarStageMap = createPattern(SolarStageMapView)
