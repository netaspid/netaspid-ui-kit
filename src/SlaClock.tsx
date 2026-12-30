import { createPattern } from './patterns/Pattern'
import { SlaClockView } from './patterns/views/SlaClock'

export type { SlaClockProps } from './patterns/views/SlaClock'

/** Application timer. */
export const SlaClock = createPattern(SlaClockView)
