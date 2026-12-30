import { createPattern } from './patterns/Pattern'
import { ParkingIdentityView } from './patterns/views/ParkingIdentity'

export type { ParkingIdentityProps } from './patterns/views/ParkingIdentity'

/** Item details / Parking. */
export const ParkingIdentity = createPattern(ParkingIdentityView)
