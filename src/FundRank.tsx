import { createPattern } from './patterns/Pattern'
import { FundRankView } from './patterns/views/FundRank'

export type { FundRankProps } from './patterns/views/FundRank'

/** Ranking / Charity. */
export const FundRank = createPattern(FundRankView)
