import { createPattern } from './patterns/Pattern'
import { AuthorMetricView } from './patterns/views/AuthorMetric'

export type { AuthorMetricProps } from './patterns/views/AuthorMetric'

/** Period indicator / Publisher. */
export const AuthorMetric = createPattern(AuthorMetricView)
