import { createPattern } from './patterns/Pattern'
import { ParkingChangesView } from './patterns/views/ParkingChanges'

export type { ParkingChangesProps } from './patterns/views/ParkingChanges'

/** Change preview / Parking. */
export const ParkingChanges = createPattern(ParkingChangesView)
