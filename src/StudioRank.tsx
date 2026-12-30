import { createPattern } from './patterns/Pattern'
import { StudioRankView } from './patterns/views/StudioRank'

export type { StudioRankProps } from './patterns/views/StudioRank'

/** Ranking / Photo studios. */
export const StudioRank = createPattern(StudioRankView)
