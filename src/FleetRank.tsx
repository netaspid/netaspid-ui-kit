import { createPattern } from './patterns/Pattern'
import { FleetRankView } from './patterns/views/FleetRank'

export type { FleetRankProps } from './patterns/views/FleetRank'

/** Ranking / Fleet management. */
export const FleetRank = createPattern(FleetRankView)
