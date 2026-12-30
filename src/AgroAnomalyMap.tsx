import { createPattern } from './patterns/Pattern'
import { AgroAnomalyMapView } from './patterns/views/AgroAnomalyMap'

export type { AgroAnomalyMapProps } from './patterns/views/AgroAnomalyMap'

/** Map of events / Greenhouses. */
export const AgroAnomalyMap = createPattern(AgroAnomalyMapView)
