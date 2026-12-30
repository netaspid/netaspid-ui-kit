import { createPattern } from './patterns/Pattern'
import { PortRankView } from './patterns/views/PortRank'

export type { PortRankProps } from './patterns/views/PortRank'

/** Ranking / Maritime logistics. */
export const PortRank = createPattern(PortRankView)
