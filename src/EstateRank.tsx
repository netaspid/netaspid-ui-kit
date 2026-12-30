import { createPattern } from './patterns/Pattern'
import { EstateRankView } from './patterns/views/EstateRank'

export type { EstateRankProps } from './patterns/views/EstateRank'

/** Ranking / Real estate. */
export const EstateRank = createPattern(EstateRankView)
