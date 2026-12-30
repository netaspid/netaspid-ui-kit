import { createPattern } from './patterns/Pattern'
import { PortRuleView } from './patterns/views/PortRule'

export type { PortRuleProps } from './patterns/views/PortRule'

/** Selection rule / Maritime logistics. */
export const PortRule = createPattern(PortRuleView)
