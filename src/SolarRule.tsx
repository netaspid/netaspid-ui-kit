import { createPattern } from './patterns/Pattern'
import { SolarRuleView } from './patterns/views/SolarRule'

export type { SolarRuleProps } from './patterns/views/SolarRule'

/** Selection rule / Solar power. */
export const SolarRule = createPattern(SolarRuleView)
