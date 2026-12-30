import { createPattern } from './patterns/Pattern'
import { PortMetricView } from './patterns/views/PortMetric'

export type { PortMetricProps } from './patterns/views/PortMetric'

/** Period indicator / Maritime logistics. */
export const PortMetric = createPattern(PortMetricView)
