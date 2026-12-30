import { createPattern } from './patterns/Pattern'
import { ParkingStageMapView } from './patterns/views/ParkingStageMap'

export type { ParkingStageMapProps } from './patterns/views/ParkingStageMap'

/** Transition matrix / Parking. */
export const ParkingStageMap = createPattern(ParkingStageMapView)
