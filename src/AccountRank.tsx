import { createPattern } from './patterns/Pattern'
import { AccountRankView } from './patterns/views/AccountRank'

export type { AccountRankProps } from './patterns/views/AccountRank'

/** Ranking / Banking. */
export const AccountRank = createPattern(AccountRankView)
