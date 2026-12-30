import { createPattern } from './patterns/Pattern'
import { CourierRuleView } from './patterns/views/CourierRule'

export type { CourierRuleProps } from './patterns/views/CourierRule'

/** Selection rule / Courier delivery. */
export const CourierRule = createPattern(CourierRuleView)
