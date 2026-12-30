import { createPattern } from './patterns/Pattern'
import { SprintRankView } from './patterns/views/SprintRank'

export type { SprintRankProps } from './patterns/views/SprintRank'

/** Ranking / Team resources. */
export const SprintRank = createPattern(SprintRankView)
