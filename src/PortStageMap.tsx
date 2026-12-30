import { createPattern } from './patterns/Pattern'
import { PortStageMapView } from './patterns/views/PortStageMap'

export type { PortStageMapProps } from './patterns/views/PortStageMap'

/** Transition matrix / Maritime logistics. */
export const PortStageMap = createPattern(PortStageMapView)
