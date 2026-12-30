import { createPattern } from './patterns/Pattern'
import { ContractRelationView } from './patterns/views/ContractRelation'

export type { ContractRelationProps } from './patterns/views/ContractRelation'

/** Related item / Contracts. */
export const ContractRelation = createPattern(ContractRelationView)
