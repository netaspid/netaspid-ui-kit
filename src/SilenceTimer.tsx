import { createPattern } from './patterns/Pattern'
import { SilenceTimerView } from './patterns/views/SilenceTimer'

export type { SilenceTimerProps } from './patterns/views/SilenceTimer'

/** Silence time. */
export const SilenceTimer = createPattern(SilenceTimerView)
