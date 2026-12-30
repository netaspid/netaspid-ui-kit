import { createPattern } from './patterns/Pattern'
import { AccountMetricView } from './patterns/views/AccountMetric'

export type { AccountMetricProps } from './patterns/views/AccountMetric'

/** Period indicator / Banking. */
export const AccountMetric = createPattern(AccountMetricView)
