import { createPattern } from './patterns/Pattern'
import { ParkingThresholdView } from './patterns/views/ParkingThreshold'

export type { ParkingThresholdProps } from './patterns/views/ParkingThreshold'

/** Threshold check / Parking. */
export const ParkingThreshold = createPattern(ParkingThresholdView)
