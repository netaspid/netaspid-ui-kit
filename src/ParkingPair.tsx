import { createPattern } from './patterns/Pattern'
import { ParkingPairView } from './patterns/views/ParkingPair'

export type { ParkingPairProps } from './patterns/views/ParkingPair'

/** Record comparison / Parking. */
export const ParkingPair = createPattern(ParkingPairView)
