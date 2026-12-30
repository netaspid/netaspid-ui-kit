import { createPattern } from './patterns/Pattern'
import { AirAnomalyMapView } from './patterns/views/AirAnomalyMap'

export type { AirAnomalyMapProps } from './patterns/views/AirAnomalyMap'

/** Map of events / Air quality. */
export const AirAnomalyMap = createPattern(AirAnomalyMapView)
