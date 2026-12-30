import { createPattern } from './patterns/Pattern'
import { ParkingThresholdsView } from './patterns/views/ParkingThresholds'

export type { ParkingThresholdsProps } from './patterns/views/ParkingThresholds'

/** Signal threshold / Parking. */
export const ParkingThresholds = createPattern(ParkingThresholdsView)
