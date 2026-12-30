import { createPattern } from './patterns/Pattern'
import { DevRankView } from './patterns/views/DevRank'

export type { DevRankProps } from './patterns/views/DevRank'

/** Ranking / Development of software. */
export const DevRank = createPattern(DevRankView)
