import { createPattern } from './patterns/Pattern'
import { CourierMetricView } from './patterns/views/CourierMetric'

export type { CourierMetricProps } from './patterns/views/CourierMetric'

/** Period indicator / Courier delivery. */
export const CourierMetric = createPattern(CourierMetricView)
