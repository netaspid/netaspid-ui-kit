import { createPattern } from './patterns/Pattern'
import { GarageRankView } from './patterns/views/GarageRank'

export type { GarageRankProps } from './patterns/views/GarageRank'

/** Ranking / Autoservice. */
export const GarageRank = createPattern(GarageRankView)
