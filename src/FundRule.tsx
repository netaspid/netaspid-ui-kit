import { createPattern } from './patterns/Pattern'
import { FundRuleView } from './patterns/views/FundRule'

export type { FundRuleProps } from './patterns/views/FundRule'

/** Selection rule / Charity. */
export const FundRule = createPattern(FundRuleView)
