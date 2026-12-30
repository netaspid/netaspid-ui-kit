import { createPattern } from './patterns/Pattern'
import { WorkshopRankView } from './patterns/views/WorkshopRank'

export type { WorkshopRankProps } from './patterns/views/WorkshopRank'

/** Ranking / Production. */
export const WorkshopRank = createPattern(WorkshopRankView)
