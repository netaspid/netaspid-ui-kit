import { createPattern } from './patterns/Pattern'
import { ContractShareView } from './patterns/views/ContractShare'

export type { ContractShareProps } from './patterns/views/ContractShare'

/** Metric breakdown / Contracts. */
export const ContractShare = createPattern(ContractShareView)
