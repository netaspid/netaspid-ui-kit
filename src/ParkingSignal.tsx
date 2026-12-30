import { createPattern } from './patterns/Pattern'
import { ParkingSignalView } from './patterns/views/ParkingSignal'

export type { ParkingSignalProps } from './patterns/views/ParkingSignal'

/** Analytics dashboard / Parking. */
export const ParkingSignal = createPattern(ParkingSignalView)
