import { createPattern } from './patterns/Pattern'
import { StreamMetricView } from './patterns/views/StreamMetric'

export type { StreamMetricProps } from './patterns/views/StreamMetric'

/** Period indicator / Streaming. */
export const StreamMetric = createPattern(StreamMetricView)
