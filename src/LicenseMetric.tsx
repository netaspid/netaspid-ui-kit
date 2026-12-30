import { createPattern } from './patterns/Pattern'
import { LicenseMetricView } from './patterns/views/LicenseMetric'

export type { LicenseMetricProps } from './patterns/views/LicenseMetric'

/** Period indicator / Subscriptions and licences. */
export const LicenseMetric = createPattern(LicenseMetricView)
