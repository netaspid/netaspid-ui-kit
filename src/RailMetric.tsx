import { createPattern } from './patterns/Pattern'
import { RailMetricView } from './patterns/views/RailMetric'

export type { RailMetricProps } from './patterns/views/RailMetric'

/** Period indicator / The railway. */
export const RailMetric = createPattern(RailMetricView)
