import { createPattern } from './patterns/Pattern'
import { RecruitRankView } from './patterns/views/RecruitRank'

export type { RecruitRankProps } from './patterns/views/RecruitRank'

/** Ranking / Staff selection. */
export const RecruitRank = createPattern(RecruitRankView)
