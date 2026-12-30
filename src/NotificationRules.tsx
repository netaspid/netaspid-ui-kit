import { createPattern } from './patterns/Pattern'
import { NotificationRulesView } from './patterns/views/NotificationRules'

export type { NotificationRulesProps } from './patterns/views/NotificationRules'

/** Notification rules. */
export const NotificationRules = createPattern(NotificationRulesView)
