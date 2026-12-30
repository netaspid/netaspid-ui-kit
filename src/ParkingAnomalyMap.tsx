import { createPattern } from './patterns/Pattern'
import { ParkingAnomalyMapView } from './patterns/views/ParkingAnomalyMap'

export type { ParkingAnomalyMapProps } from './patterns/views/ParkingAnomalyMap'

/** Map of events / Parking. */
export const ParkingAnomalyMap = createPattern(ParkingAnomalyMapView)
