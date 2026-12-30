import { createPattern } from './patterns/Pattern'
import { AirRankView } from './patterns/views/AirRank'

export type { AirRankProps } from './patterns/views/AirRank'

/** Ranking / Air quality. */
export const AirRank = createPattern(AirRankView)
