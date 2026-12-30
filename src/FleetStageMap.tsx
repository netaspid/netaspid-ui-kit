import { createPattern } from './patterns/Pattern'
import { FleetStageMapView } from './patterns/views/FleetStageMap'

export type { FleetStageMapProps } from './patterns/views/FleetStageMap'

/** Transition matrix / Fleet management. */
export const FleetStageMap = createPattern(FleetStageMapView)
