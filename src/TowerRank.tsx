import { createPattern } from './patterns/Pattern'
import { TowerRankView } from './patterns/views/TowerRank'

export type { TowerRankProps } from './patterns/views/TowerRank'

/** Ranking / Telecom. */
export const TowerRank = createPattern(TowerRankView)
