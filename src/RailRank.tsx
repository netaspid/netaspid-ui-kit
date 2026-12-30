import { createPattern } from './patterns/Pattern'
import { RailRankView } from './patterns/views/RailRank'

export type { RailRankProps } from './patterns/views/RailRank'

/** Ranking / The railway. */
export const RailRank = createPattern(RailRankView)
