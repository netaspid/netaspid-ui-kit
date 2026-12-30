import { createPattern } from './patterns/Pattern'
import { WaterRuleView } from './patterns/views/WaterRule'

export type { WaterRuleProps } from './patterns/views/WaterRule'

/** Selection rule / Water supply. */
export const WaterRule = createPattern(WaterRuleView)
