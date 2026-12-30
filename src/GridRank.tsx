import { createPattern } from './patterns/Pattern'
import { GridRankView } from './patterns/views/GridRank'

export type { GridRankProps } from './patterns/views/GridRank'

/** Ranking / The power grid. */
export const GridRank = createPattern(GridRankView)
