import { createPattern } from './patterns/Pattern'
import { ReturnsRankView } from './patterns/views/ReturnsRank'

export type { ReturnsRankProps } from './patterns/views/ReturnsRank'

/** Ranking / Reverse logistics. */
export const ReturnsRank = createPattern(ReturnsRankView)
