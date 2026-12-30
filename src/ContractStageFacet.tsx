import { createPattern } from './patterns/Pattern'
import { ContractStageFacetView } from './patterns/views/ContractStageFacet'

export type { ContractStageFacetProps } from './patterns/views/ContractStageFacet'

/** Stage filter / Contracts. */
export const ContractStageFacet = createPattern(ContractStageFacetView)
