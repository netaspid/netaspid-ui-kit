import { createPattern } from './patterns/Pattern'
import { SprintRuleView } from './patterns/views/SprintRule'

export type { SprintRuleProps } from './patterns/views/SprintRule'

/** Selection rule / Team resources. */
export const SprintRule = createPattern(SprintRuleView)
