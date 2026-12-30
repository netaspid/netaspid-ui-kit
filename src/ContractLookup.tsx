import { createPattern } from './patterns/Pattern'
import { ContractLookupView } from './patterns/views/ContractLookup'

export type { ContractLookupProps } from './patterns/views/ContractLookup'

/** Item lookup / Contracts. */
export const ContractLookup = createPattern(ContractLookupView)
