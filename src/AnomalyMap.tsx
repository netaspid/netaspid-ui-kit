import { createPattern } from './patterns/Pattern'
import { AnomalyMapView } from './patterns/views/AnomalyMap'

export type { AnomalyMapProps } from './patterns/views/AnomalyMap'

/** Anomalies. */
export const AnomalyMap = createPattern(AnomalyMapView)
