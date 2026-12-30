import { createPattern } from './patterns/Pattern'
import { ContractStatusActionView } from './patterns/views/ContractStatusAction'

export type { ContractStatusActionProps } from './patterns/views/ContractStatusAction'

/** Status action / Contracts. */
export const ContractStatusAction = createPattern(ContractStatusActionView)
