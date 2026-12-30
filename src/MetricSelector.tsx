import { createPattern } from './patterns/Pattern'
import { MetricSelectorView } from './patterns/views/MetricSelector'

export type { MetricSelectorProps } from './patterns/views/MetricSelector'

/** Choosing a metric. */
export const MetricSelector = createPattern(MetricSelectorView)
