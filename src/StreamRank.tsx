import { createPattern } from './patterns/Pattern'
import { StreamRankView } from './patterns/views/StreamRank'

export type { StreamRankProps } from './patterns/views/StreamRank'

/** Ranking / Streaming. */
export const StreamRank = createPattern(StreamRankView)
