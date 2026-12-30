import { createPattern } from './patterns/Pattern'
import { WaterRankView } from './patterns/views/WaterRank'

export type { WaterRankProps } from './patterns/views/WaterRank'

/** Ranking / Water supply. */
export const WaterRank = createPattern(WaterRankView)
