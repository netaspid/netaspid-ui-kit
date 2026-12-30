import { createPattern } from './patterns/Pattern'
import { BudgetRankView } from './patterns/views/BudgetRank'

export type { BudgetRankProps } from './patterns/views/BudgetRank'

/** Ranking / Budget planning. */
export const BudgetRank = createPattern(BudgetRankView)
