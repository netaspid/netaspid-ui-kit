import { createPattern } from './patterns/Pattern'
import { LicenseSelectionTotalView } from './patterns/views/LicenseSelectionTotal'

export type { LicenseSelectionTotalProps } from './patterns/views/LicenseSelectionTotal'

/** Selection total / Subscriptions and licences. */
export const LicenseSelectionTotal = createPattern(LicenseSelectionTotalView)
