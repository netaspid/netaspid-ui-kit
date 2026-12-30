import { createPattern } from './patterns/Pattern'
import { HumidityGaugeView } from './patterns/views/HumidityGauge'

export type { HumidityGaugeProps } from './patterns/views/HumidityGauge'

/** Humidity. */
export const HumidityGauge = createPattern(HumidityGaugeView)
