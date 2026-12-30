import { createPattern } from './patterns/Pattern'
import { TableRankView } from './patterns/views/TableRank'

export type { TableRankProps } from './patterns/views/TableRank'

/** Ranking / Restaurant. */
export const TableRank = createPattern(TableRankView)
