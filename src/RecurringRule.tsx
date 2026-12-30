import { createPattern } from './patterns/Pattern'
import { RecurringRuleView } from './patterns/views/RecurringRule'

export type { RecurringRuleProps } from './patterns/views/RecurringRule'

/** Recurrence rule. */
export const RecurringRule = createPattern(RecurringRuleView)
