import { createPattern } from './patterns/Pattern'
import { CloudRuleView } from './patterns/views/CloudRule'

export type { CloudRuleProps } from './patterns/views/CloudRule'

/** Selection rule / Cloud resources. */
export const CloudRule = createPattern(CloudRuleView)
