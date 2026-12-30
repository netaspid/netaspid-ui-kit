import { createPattern } from './patterns/Pattern'
import { ParkingProjectionView } from './patterns/views/ParkingProjection'

export type { ParkingProjectionProps } from './patterns/views/ParkingProjection'

/** Period forecast / Parking. */
export const ParkingProjection = createPattern(ParkingProjectionView)
