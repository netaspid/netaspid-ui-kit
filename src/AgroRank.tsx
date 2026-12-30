import { createPattern } from './patterns/Pattern'
import { AgroRankView } from './patterns/views/AgroRank'

export type { AgroRankProps } from './patterns/views/AgroRank'

/** Ranking / Greenhouses. */
export const AgroRank = createPattern(AgroRankView)
