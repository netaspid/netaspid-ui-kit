import { createPattern } from './patterns/Pattern'
import { ContractIdentityView } from './patterns/views/ContractIdentity'

export type { ContractIdentityProps } from './patterns/views/ContractIdentity'

/** Item details / Contracts. */
export const ContractIdentity = createPattern(ContractIdentityView)
