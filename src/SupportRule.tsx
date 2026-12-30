import { createPattern } from './patterns/Pattern'
import { SupportRuleView } from './patterns/views/SupportRule'

export type { SupportRuleProps } from './patterns/views/SupportRule'

/** Selection rule / Support. */
export const SupportRule = createPattern(SupportRuleView)
