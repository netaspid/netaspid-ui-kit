import { createPattern } from './patterns/Pattern'
import { SprintMetricView } from './patterns/views/SprintMetric'

export type { SprintMetricProps } from './patterns/views/SprintMetric'

/** Period indicator / Team resources. */
export const SprintMetric = createPattern(SprintMetricView)
