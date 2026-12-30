import { createPattern } from './patterns/Pattern'
import { SalonRankView } from './patterns/views/SalonRank'

export type { SalonRankProps } from './patterns/views/SalonRank'

/** Ranking / Salons and services. */
export const SalonRank = createPattern(SalonRankView)
