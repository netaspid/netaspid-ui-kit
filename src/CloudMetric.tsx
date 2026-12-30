import { createPattern } from './patterns/Pattern'
import { CloudMetricView } from './patterns/views/CloudMetric'

export type { CloudMetricProps } from './patterns/views/CloudMetric'

/** Period indicator / Cloud resources. */
export const CloudMetric = createPattern(CloudMetricView)
