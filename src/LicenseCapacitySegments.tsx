import { createPattern } from './patterns/Pattern'
import { LicenseCapacitySegmentsView } from './patterns/views/LicenseCapacitySegments'

export type { LicenseCapacitySegmentsProps } from './patterns/views/LicenseCapacitySegments'

/** Structure / Subscriptions and licences. */
export const LicenseCapacitySegments = createPattern(LicenseCapacitySegmentsView)
