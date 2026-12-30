import { createPattern } from './patterns/Pattern'
import { ContractOwnerView } from './patterns/views/ContractOwner'

export type { ContractOwnerProps } from './patterns/views/ContractOwner'

/** Assignee selection / Contracts. */
export const ContractOwner = createPattern(ContractOwnerView)
