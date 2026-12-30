import { createPattern } from './patterns/Pattern'
import { AutomationRuleView } from './patterns/views/AutomationRule'

export type { AutomationRuleProps } from './patterns/views/AutomationRule'

/** Automation rule. */
export const AutomationRule = createPattern(AutomationRuleView)
