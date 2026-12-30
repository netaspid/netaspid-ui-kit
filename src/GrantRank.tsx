import { createPattern } from './patterns/Pattern'
import { GrantRankView } from './patterns/views/GrantRank'

export type { GrantRankProps } from './patterns/views/GrantRank'

/** Ranking / Grants. */
export const GrantRank = createPattern(GrantRankView)
