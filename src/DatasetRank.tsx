import { createPattern } from './patterns/Pattern'
import { DatasetRankView } from './patterns/views/DatasetRank'

export type { DatasetRankProps } from './patterns/views/DatasetRank'

/** Ranking / Data markup. */
export const DatasetRank = createPattern(DatasetRankView)
