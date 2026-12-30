import { createPattern } from './patterns/Pattern'
import { GradientStopsView } from './patterns/views/GradientStops'

export type { GradientStopsProps } from './patterns/views/GradientStops'

/** Color dots. */
export const GradientStops = createPattern(GradientStopsView)
