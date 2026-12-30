import { createPattern } from './patterns/Pattern'
import { ParkingSelectionTotalView } from './patterns/views/ParkingSelectionTotal'

export type { ParkingSelectionTotalProps } from './patterns/views/ParkingSelectionTotal'

/** Selection total / Parking. */
export const ParkingSelectionTotal = createPattern(ParkingSelectionTotalView)
