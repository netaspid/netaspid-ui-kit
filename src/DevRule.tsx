import { createPattern } from './patterns/Pattern'
import { DevRuleView } from './patterns/views/DevRule'

export type { DevRuleProps } from './patterns/views/DevRule'

/** Selection rule / Development of software. */
export const DevRule = createPattern(DevRuleView)
