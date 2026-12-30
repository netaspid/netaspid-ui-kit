import { createPattern } from './patterns/Pattern'
import { MoveRankView } from './patterns/views/MoveRank'

export type { MoveRankProps } from './patterns/views/MoveRank'

/** Ranking / Relocations. */
export const MoveRank = createPattern(MoveRankView)
