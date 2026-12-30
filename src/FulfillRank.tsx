import { createPattern } from './patterns/Pattern'
import { FulfillRankView } from './patterns/views/FulfillRank'

export type { FulfillRankProps } from './patterns/views/FulfillRank'

/** Ranking / Warehouse and equipment. */
export const FulfillRank = createPattern(FulfillRankView)
