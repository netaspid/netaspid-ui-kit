import { createPattern } from './patterns/Pattern'
import { ContractChangesView } from './patterns/views/ContractChanges'

export type { ContractChangesProps } from './patterns/views/ContractChanges'

/** Change preview / Contracts. */
export const ContractChanges = createPattern(ContractChangesView)
