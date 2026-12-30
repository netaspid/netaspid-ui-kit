import { createPattern } from './patterns/Pattern'
import { SupportRankView } from './patterns/views/SupportRank'

export type { SupportRankProps } from './patterns/views/SupportRank'

/** Ranking / Support. */
export const SupportRank = createPattern(SupportRankView)
