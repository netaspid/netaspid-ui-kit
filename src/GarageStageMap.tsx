import { createPattern } from './patterns/Pattern'
import { GarageStageMapView } from './patterns/views/GarageStageMap'

export type { GarageStageMapProps } from './patterns/views/GarageStageMap'

/** Transition matrix / Autoservice. */
export const GarageStageMap = createPattern(GarageStageMapView)
