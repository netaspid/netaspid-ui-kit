import { createPattern } from './patterns/Pattern'
import { ParkingStatusActionView } from './patterns/views/ParkingStatusAction'

export type { ParkingStatusActionProps } from './patterns/views/ParkingStatusAction'

/** Status action / Parking. */
export const ParkingStatusAction = createPattern(ParkingStatusActionView)
