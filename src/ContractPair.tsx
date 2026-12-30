import { createPattern } from './patterns/Pattern'
import { ContractPairView } from './patterns/views/ContractPair'

export type { ContractPairProps } from './patterns/views/ContractPair'

/** Record comparison / Contracts. */
export const ContractPair = createPattern(ContractPairView)
