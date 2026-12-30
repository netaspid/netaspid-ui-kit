import { createPattern } from './patterns/Pattern'
import { ParkingTopologyView } from './patterns/views/ParkingTopology'

export type { ParkingTopologyProps } from './patterns/views/ParkingTopology'

/** Links / Parking. */
export const ParkingTopology = createPattern(ParkingTopologyView)
