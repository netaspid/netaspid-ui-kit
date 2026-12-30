import { createPattern } from './patterns/Pattern'
import { LicenseThresholdView } from './patterns/views/LicenseThreshold'

export type { LicenseThresholdProps } from './patterns/views/LicenseThreshold'

/** Threshold check / Subscriptions and licences. */
export const LicenseThreshold = createPattern(LicenseThresholdView)
