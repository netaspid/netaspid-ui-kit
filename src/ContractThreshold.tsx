import { createPattern } from './patterns/Pattern'
import { ContractThresholdView } from './patterns/views/ContractThreshold'

export type { ContractThresholdProps } from './patterns/views/ContractThreshold'

/** Threshold check / Contracts. */
export const ContractThreshold = createPattern(ContractThresholdView)
