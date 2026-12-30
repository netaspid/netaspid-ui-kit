import { createPattern } from './patterns/Pattern'
import { ContractRuleView } from './patterns/views/ContractRule'

export type { ContractRuleProps } from './patterns/views/ContractRule'

/** Selection rule / Contracts. */
export const ContractRule = createPattern(ContractRuleView)
