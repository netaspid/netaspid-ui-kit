import { createPattern } from './patterns/Pattern'
import { ContractBatchView } from './patterns/views/ContractBatch'

export type { ContractBatchProps } from './patterns/views/ContractBatch'

/** Batch operation / Contracts. */
export const ContractBatch = createPattern(ContractBatchView)
