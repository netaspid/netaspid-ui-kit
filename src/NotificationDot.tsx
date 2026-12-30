import { createPattern } from './patterns/Pattern'
import { NotificationDotView } from './patterns/views/NotificationDot'

export type { NotificationDotProps } from './patterns/views/NotificationDot'

/** Indicator of new. */
export const NotificationDot = createPattern(NotificationDotView)
