import { createPattern } from './patterns/Pattern'
import { CourierRankView } from './patterns/views/CourierRank'

export type { CourierRankProps } from './patterns/views/CourierRank'

/** Ranking / Courier delivery. */
export const CourierRank = createPattern(CourierRankView)
