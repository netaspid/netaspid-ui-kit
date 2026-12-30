import { createPattern } from './patterns/Pattern'
import { RailRuleView } from './patterns/views/RailRule'

export type { RailRuleProps } from './patterns/views/RailRule'

/** Selection rule / The railway. */
export const RailRule = createPattern(RailRuleView)
