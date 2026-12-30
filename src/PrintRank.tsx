import { createPattern } from './patterns/Pattern'
import { PrintRankView } from './patterns/views/PrintRank'

export type { PrintRankProps } from './patterns/views/PrintRank'

/** Ranking / Printing. */
export const PrintRank = createPattern(PrintRankView)
