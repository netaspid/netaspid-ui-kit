import { createPattern } from './patterns/Pattern'
import { SportRankView } from './patterns/views/SportRank'

export type { SportRankProps } from './patterns/views/SportRank'

/** Ranking / Sports clubs. */
export const SportRank = createPattern(SportRankView)
