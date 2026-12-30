import { createPattern } from './patterns/Pattern'
import { RepairRankView } from './patterns/views/RepairRank'

export type { RepairRankProps } from './patterns/views/RepairRank'

/** Ranking / Repair of machinery. */
export const RepairRank = createPattern(RepairRankView)
