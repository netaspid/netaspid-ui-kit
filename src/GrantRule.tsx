import { createPattern } from './patterns/Pattern'
import { GrantRuleView } from './patterns/views/GrantRule'

export type { GrantRuleProps } from './patterns/views/GrantRule'

/** Selection rule / Grants. */
export const GrantRule = createPattern(GrantRuleView)
