import { createPattern } from './patterns/Pattern'
import { MetricTokenView } from './patterns/views/MetricToken'

export type { MetricTokenProps } from './patterns/views/MetricToken'

/** Indicator card. */
export const MetricToken = createPattern(MetricTokenView)
