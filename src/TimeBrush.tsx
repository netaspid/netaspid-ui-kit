import { createPattern } from './patterns/Pattern'
import { TimeBrushView } from './patterns/views/TimeBrush'

export type { TimeBrushProps } from './patterns/views/TimeBrush'

/** Selection of intervals. */
export const TimeBrush = createPattern(TimeBrushView)
