import { createPattern } from './patterns/Pattern'
import { EstateRuleView } from './patterns/views/EstateRule'

export type { EstateRuleProps } from './patterns/views/EstateRule'

/** Selection rule / Real estate. */
export const EstateRule = createPattern(EstateRuleView)
