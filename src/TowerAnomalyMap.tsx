import { createPattern } from './patterns/Pattern'
import { TowerAnomalyMapView } from './patterns/views/TowerAnomalyMap'

export type { TowerAnomalyMapProps } from './patterns/views/TowerAnomalyMap'

/** Map of events / Telecom. */
export const TowerAnomalyMap = createPattern(TowerAnomalyMapView)
