import { createPattern } from './patterns/Pattern'
import { StudioMetricView } from './patterns/views/StudioMetric'

export type { StudioMetricProps } from './patterns/views/StudioMetric'

/** Period indicator / Photo studios. */
export const StudioMetric = createPattern(StudioMetricView)
