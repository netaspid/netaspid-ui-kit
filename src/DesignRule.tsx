import { createPattern } from './patterns/Pattern'
import { DesignRuleView } from './patterns/views/DesignRule'

export type { DesignRuleProps } from './patterns/views/DesignRule'

/** Selection rule / Designing. */
export const DesignRule = createPattern(DesignRuleView)
