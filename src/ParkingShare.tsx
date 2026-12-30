import { createPattern } from './patterns/Pattern'
import { ParkingShareView } from './patterns/views/ParkingShare'

export type { ParkingShareProps } from './patterns/views/ParkingShare'

/** Metric breakdown / Parking. */
export const ParkingShare = createPattern(ParkingShareView)
