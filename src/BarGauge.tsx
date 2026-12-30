import { createPattern } from './patterns/Pattern'
import { BarGaugeView } from './patterns/views/BarGauge'

export type { BarGaugeProps } from './patterns/views/BarGauge'

/** Linear scales. */
export const BarGauge = createPattern(BarGaugeView)
