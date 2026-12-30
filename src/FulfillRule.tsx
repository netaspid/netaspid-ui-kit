import { createPattern } from './patterns/Pattern'
import { FulfillRuleView } from './patterns/views/FulfillRule'

export type { FulfillRuleProps } from './patterns/views/FulfillRule'

/** Selection rule / Warehouse and equipment. */
export const FulfillRule = createPattern(FulfillRuleView)
