import { createPattern } from './patterns/Pattern'
import { AirRuleView } from './patterns/views/AirRule'

export type { AirRuleProps } from './patterns/views/AirRule'

/** Selection rule / Air quality. */
export const AirRule = createPattern(AirRuleView)
