import { createPattern } from './patterns/Pattern'
import { SolarAnomalyMapView } from './patterns/views/SolarAnomalyMap'

export type { SolarAnomalyMapProps } from './patterns/views/SolarAnomalyMap'

/** Map of events / Solar power. */
export const SolarAnomalyMap = createPattern(SolarAnomalyMapView)
