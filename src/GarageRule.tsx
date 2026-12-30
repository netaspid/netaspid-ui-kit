import { createPattern } from './patterns/Pattern'
import { GarageRuleView } from './patterns/views/GarageRule'

export type { GarageRuleProps } from './patterns/views/GarageRule'

/** Selection rule / Autoservice. */
export const GarageRule = createPattern(GarageRuleView)
