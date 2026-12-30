import { createPattern } from './patterns/Pattern'
import { ReturnsMetricView } from './patterns/views/ReturnsMetric'

export type { ReturnsMetricProps } from './patterns/views/ReturnsMetric'

/** Period indicator / Reverse logistics. */
export const ReturnsMetric = createPattern(ReturnsMetricView)
