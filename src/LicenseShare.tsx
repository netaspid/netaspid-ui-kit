import { createPattern } from './patterns/Pattern'
import { LicenseShareView } from './patterns/views/LicenseShare'

export type { LicenseShareProps } from './patterns/views/LicenseShare'

/** Metric breakdown / Subscriptions and licences. */
export const LicenseShare = createPattern(LicenseShareView)
