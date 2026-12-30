import { createPattern } from './patterns/Pattern'
import { MeetRankView } from './patterns/views/MeetRank'

export type { MeetRankProps } from './patterns/views/MeetRank'

/** Ranking / Negotiating. */
export const MeetRank = createPattern(MeetRankView)
