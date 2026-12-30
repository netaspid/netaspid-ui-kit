import { createPattern } from './patterns/Pattern'
import { FundMetricView } from './patterns/views/FundMetric'

export type { FundMetricProps } from './patterns/views/FundMetric'

/** Period indicator / Charity. */
export const FundMetric = createPattern(FundMetricView)
