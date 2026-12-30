import { createPattern } from './patterns/Pattern'
import { ParkingMetricView } from './patterns/views/ParkingMetric'

export type { ParkingMetricProps } from './patterns/views/ParkingMetric'

/** Period indicator / Parking. */
export const ParkingMetric = createPattern(ParkingMetricView)
