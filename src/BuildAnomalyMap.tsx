import { createPattern } from './patterns/Pattern'
import { BuildAnomalyMapView } from './patterns/views/BuildAnomalyMap'

export type { BuildAnomalyMapProps } from './patterns/views/BuildAnomalyMap'

/** Map of events / Assembling systems. */
export const BuildAnomalyMap = createPattern(BuildAnomalyMapView)
