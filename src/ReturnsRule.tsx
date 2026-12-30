import { createPattern } from './patterns/Pattern'
import { ReturnsRuleView } from './patterns/views/ReturnsRule'

export type { ReturnsRuleProps } from './patterns/views/ReturnsRule'

/** Selection rule / Reverse logistics. */
export const ReturnsRule = createPattern(ReturnsRuleView)
