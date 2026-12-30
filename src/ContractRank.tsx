import { createPattern } from './patterns/Pattern'
import { ContractRankView } from './patterns/views/ContractRank'

export type { ContractRankProps } from './patterns/views/ContractRank'

/** Ranking / Contracts. */
export const ContractRank = createPattern(ContractRankView)
