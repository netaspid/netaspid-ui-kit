import { createPattern } from './patterns/Pattern'
import { ContentRankView } from './patterns/views/ContentRank'

export type { ContentRankProps } from './patterns/views/ContentRank'

/** Ranking / Editorial. */
export const ContentRank = createPattern(ContentRankView)
