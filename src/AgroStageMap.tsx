import { createPattern } from './patterns/Pattern'
import { AgroStageMapView } from './patterns/views/AgroStageMap'

export type { AgroStageMapProps } from './patterns/views/AgroStageMap'

/** Transition matrix / Greenhouses. */
export const AgroStageMap = createPattern(AgroStageMapView)
