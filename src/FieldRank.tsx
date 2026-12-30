import { createPattern } from './patterns/Pattern'
import { FieldRankView } from './patterns/views/FieldRank'

export type { FieldRankProps } from './patterns/views/FieldRank'

/** Ranking / On-site service. */
export const FieldRank = createPattern(FieldRankView)
