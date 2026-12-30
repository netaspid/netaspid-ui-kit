import { createPattern } from './patterns/Pattern'
import { PolicyRankView } from './patterns/views/PolicyRank'

export type { PolicyRankProps } from './patterns/views/PolicyRank'

/** Ranking / Insurance. */
export const PolicyRank = createPattern(PolicyRankView)
