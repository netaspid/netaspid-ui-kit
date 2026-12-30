import { createPattern } from './patterns/Pattern'
import { SupplyRankView } from './patterns/views/SupplyRank'

export type { SupplyRankProps } from './patterns/views/SupplyRank'

/** Ranking / Procurement. */
export const SupplyRank = createPattern(SupplyRankView)
