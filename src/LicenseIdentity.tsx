import { createPattern } from './patterns/Pattern'
import { LicenseIdentityView } from './patterns/views/LicenseIdentity'

export type { LicenseIdentityProps } from './patterns/views/LicenseIdentity'

/** Item details / Subscriptions and licences. */
export const LicenseIdentity = createPattern(LicenseIdentityView)
