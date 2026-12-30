import { createPattern } from './patterns/Pattern'
import { NotificationCenterView } from './patterns/views/NotificationCenter'

export type { NotificationCenterProps } from './patterns/views/NotificationCenter'

/** Notification centre. */
export const NotificationCenter = createPattern(NotificationCenterView)
