import { createPattern } from './patterns/Pattern'
import { WorkshopRuleView } from './patterns/views/WorkshopRule'

export type { WorkshopRuleProps } from './patterns/views/WorkshopRule'

/** Selection rule / Production. */
export const WorkshopRule = createPattern(WorkshopRuleView)
