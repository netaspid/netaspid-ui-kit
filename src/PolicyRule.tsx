import { createPattern } from './patterns/Pattern'
import { PolicyRuleView } from './patterns/views/PolicyRule'

export type { PolicyRuleProps } from './patterns/views/PolicyRule'

/** Selection rule / Insurance. */
export const PolicyRule = createPattern(PolicyRuleView)
