import { createPattern } from './patterns/Pattern'
import { DesignMetricView } from './patterns/views/DesignMetric'

export type { DesignMetricProps } from './patterns/views/DesignMetric'

/** Period indicator / Designing. */
export const DesignMetric = createPattern(DesignMetricView)
