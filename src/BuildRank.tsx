import { createPattern } from './patterns/Pattern'
import { BuildRankView } from './patterns/views/BuildRank'

export type { BuildRankProps } from './patterns/views/BuildRank'

/** Ranking / Assembling systems. */
export const BuildRank = createPattern(BuildRankView)
