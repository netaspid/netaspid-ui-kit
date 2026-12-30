import { createPattern } from './patterns/Pattern'
import { DesignRankView } from './patterns/views/DesignRank'

export type { DesignRankProps } from './patterns/views/DesignRank'

/** Ranking / Designing. */
export const DesignRank = createPattern(DesignRankView)
