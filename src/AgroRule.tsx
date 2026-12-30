import { createPattern } from './patterns/Pattern'
import { AgroRuleView } from './patterns/views/AgroRule'

export type { AgroRuleProps } from './patterns/views/AgroRule'

/** Selection rule / Greenhouses. */
export const AgroRule = createPattern(AgroRuleView)
