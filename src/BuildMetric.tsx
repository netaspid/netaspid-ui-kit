import { createPattern } from './patterns/Pattern'
import { BuildMetricView } from './patterns/views/BuildMetric'

export type { BuildMetricProps } from './patterns/views/BuildMetric'

/** Period indicator / Assembling systems. */
export const BuildMetric = createPattern(BuildMetricView)
