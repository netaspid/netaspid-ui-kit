import { createPattern } from './patterns/Pattern'
import { ExpenseRankView } from './patterns/views/ExpenseRank'

export type { ExpenseRankProps } from './patterns/views/ExpenseRank'

/** Ranking / Advance reports. */
export const ExpenseRank = createPattern(ExpenseRankView)
