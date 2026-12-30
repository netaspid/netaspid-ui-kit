import { createPattern } from './patterns/Pattern'
import { ContractSignalView } from './patterns/views/ContractSignal'

export type { ContractSignalProps } from './patterns/views/ContractSignal'

/** Analytics dashboard / Contracts. */
export const ContractSignal = createPattern(ContractSignalView)
