import { createPattern } from './patterns/Pattern'
import { WaterStageMapView } from './patterns/views/WaterStageMap'

export type { WaterStageMapProps } from './patterns/views/WaterStageMap'

/** Transition matrix / Water supply. */
export const WaterStageMap = createPattern(WaterStageMapView)
