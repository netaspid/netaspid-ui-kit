import { createPattern } from './patterns/Pattern'
import { SupplyRuleView } from './patterns/views/SupplyRule'

export type { SupplyRuleProps } from './patterns/views/SupplyRule'

/** Selection rule / Procurement. */
export const SupplyRule = createPattern(SupplyRuleView)
