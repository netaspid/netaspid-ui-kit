import { createPattern } from './patterns/Pattern'
import { ContentMetricView } from './patterns/views/ContentMetric'

export type { ContentMetricProps } from './patterns/views/ContentMetric'

/** Period indicator / Editorial. */
export const ContentMetric = createPattern(ContentMetricView)
