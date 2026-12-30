import { createPattern } from './patterns/Pattern'
import { ContractProjectionView } from './patterns/views/ContractProjection'

export type { ContractProjectionProps } from './patterns/views/ContractProjection'

/** Period forecast / Contracts. */
export const ContractProjection = createPattern(ContractProjectionView)
