import { createPattern } from './patterns/Pattern'
import { PitchRankView } from './patterns/views/PitchRank'

export type { PitchRankProps } from './patterns/views/PitchRank'

/** Ranking / Advertising agency. */
export const PitchRank = createPattern(PitchRankView)
