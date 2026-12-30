import { createPattern } from './patterns/Pattern'
import { LicenseReportView } from './patterns/views/LicenseReport'

export type { LicenseReportProps } from './patterns/views/LicenseReport'

/** Export report / Subscriptions and licences. */
export const LicenseReport = createPattern(LicenseReportView)
