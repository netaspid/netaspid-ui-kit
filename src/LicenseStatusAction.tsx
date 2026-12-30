import { createPattern } from './patterns/Pattern'
import { LicenseStatusActionView } from './patterns/views/LicenseStatusAction'

export type { LicenseStatusActionProps } from './patterns/views/LicenseStatusAction'

/** Status action / Subscriptions and licences. */
export const LicenseStatusAction = createPattern(LicenseStatusActionView)
