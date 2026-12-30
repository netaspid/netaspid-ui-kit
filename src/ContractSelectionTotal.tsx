import { createPattern } from './patterns/Pattern'
import { ContractSelectionTotalView } from './patterns/views/ContractSelectionTotal'

export type { ContractSelectionTotalProps } from './patterns/views/ContractSelectionTotal'

/** Selection total / Contracts. */
export const ContractSelectionTotal = createPattern(ContractSelectionTotalView)
