import { createPattern } from './patterns/Pattern'
import { WaterAnomalyMapView } from './patterns/views/WaterAnomalyMap'

export type { WaterAnomalyMapProps } from './patterns/views/WaterAnomalyMap'

/** Map of events / Water supply. */
export const WaterAnomalyMap = createPattern(WaterAnomalyMapView)
