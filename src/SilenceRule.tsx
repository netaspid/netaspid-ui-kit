import { createPattern } from './patterns/Pattern'
import { SilenceRuleView } from './patterns/views/SilenceRule'

export type { SilenceRuleProps } from './patterns/views/SilenceRule'

/** Notification pause. */
export const SilenceRule = createPattern(SilenceRuleView)
