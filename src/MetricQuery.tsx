import { createPattern } from './patterns/Pattern'
import { MetricQueryView } from './patterns/views/MetricQuery'

export type { MetricQueryProps } from './patterns/views/MetricQuery'

/** Requesting metrics. */
export const MetricQuery = createPattern(MetricQueryView)
