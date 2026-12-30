import { createPattern } from './patterns/Pattern'
import { GaugeView } from './patterns/views/Gauge'

export type { GaugeProps } from './patterns/views/Gauge'

/** Scale. */
export const Gauge = createPattern(GaugeView)
