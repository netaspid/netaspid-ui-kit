import { createPattern } from './patterns/Pattern'
import { ParkingOwnerView } from './patterns/views/ParkingOwner'

export type { ParkingOwnerProps } from './patterns/views/ParkingOwner'

/** Assignee selection / Parking. */
export const ParkingOwner = createPattern(ParkingOwnerView)
