import { createPattern } from './patterns/Pattern'
import { SolarRankView } from './patterns/views/SolarRank'

export type { SolarRankProps } from './patterns/views/SolarRank'

/** Ranking / Solar power. */
export const SolarRank = createPattern(SolarRankView)
