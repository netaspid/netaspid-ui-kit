import { createPattern } from './patterns/Pattern'
import { FleetRuleView } from './patterns/views/FleetRule'

export type { FleetRuleProps } from './patterns/views/FleetRule'

/** Selection rule / Fleet management. */
export const FleetRule = createPattern(FleetRuleView)
