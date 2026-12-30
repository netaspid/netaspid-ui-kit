import { createPattern } from './patterns/Pattern'
import { MediaRankView } from './patterns/views/MediaRank'

export type { MediaRankProps } from './patterns/views/MediaRank'

/** Ranking / Media planning. */
export const MediaRank = createPattern(MediaRankView)
