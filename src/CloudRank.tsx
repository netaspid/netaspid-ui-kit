import { createPattern } from './patterns/Pattern'
import { CloudRankView } from './patterns/views/CloudRank'

export type { CloudRankProps } from './patterns/views/CloudRank'

/** Ranking / Cloud resources. */
export const CloudRank = createPattern(CloudRankView)
