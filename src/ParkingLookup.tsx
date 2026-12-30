import { createPattern } from './patterns/Pattern'
import { ParkingLookupView } from './patterns/views/ParkingLookup'

export type { ParkingLookupProps } from './patterns/views/ParkingLookup'

/** Item lookup / Parking. */
export const ParkingLookup = createPattern(ParkingLookupView)
