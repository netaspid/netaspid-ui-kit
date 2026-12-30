import { createPattern } from './patterns/Pattern'
import { AirMetricView } from './patterns/views/AirMetric'

export type { AirMetricProps } from './patterns/views/AirMetric'

/** Period indicator / Air quality. */
export const AirMetric = createPattern(AirMetricView)
