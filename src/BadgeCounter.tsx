import { createPattern } from './patterns/Pattern'
import { BadgeCounterView } from './patterns/views/BadgeCounter'

export type { BadgeCounterProps } from './patterns/views/BadgeCounter'

/** Indicator of quantity. */
export const BadgeCounter = createPattern(BadgeCounterView)
