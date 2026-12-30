import { createPattern } from './patterns/Pattern'
import { DevMetricView } from './patterns/views/DevMetric'

export type { DevMetricProps } from './patterns/views/DevMetric'

/** Period indicator / Development of software. */
export const DevMetric = createPattern(DevMetricView)
