import { createPattern } from './patterns/Pattern'
import { ParkingRankView } from './patterns/views/ParkingRank'

export type { ParkingRankProps } from './patterns/views/ParkingRank'

/** Ranking / Parking. */
export const ParkingRank = createPattern(ParkingRankView)
