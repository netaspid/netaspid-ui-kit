import { createPattern } from './patterns/Pattern'
import { GridMetricView } from './patterns/views/GridMetric'

export type { GridMetricProps } from './patterns/views/GridMetric'

/** Period indicator / The power grid. */
export const GridMetric = createPattern(GridMetricView)
