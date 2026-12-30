import { createPattern } from './patterns/Pattern'
import { RepairRuleView } from './patterns/views/RepairRule'

export type { RepairRuleProps } from './patterns/views/RepairRule'

/** Selection rule / Repair of machinery. */
export const RepairRule = createPattern(RepairRuleView)
