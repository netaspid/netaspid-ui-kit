import { createPattern } from './patterns/Pattern'
import { ParkingEventRibbonView } from './patterns/views/ParkingEventRibbon'

export type { ParkingEventRibbonProps } from './patterns/views/ParkingEventRibbon'

/** History / Parking. */
export const ParkingEventRibbon = createPattern(ParkingEventRibbonView)
