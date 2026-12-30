import { createPattern } from './patterns/Pattern'
import { LicenseOwnerView } from './patterns/views/LicenseOwner'

export type { LicenseOwnerProps } from './patterns/views/LicenseOwner'

/** Assignee selection / Subscriptions and licences. */
export const LicenseOwner = createPattern(LicenseOwnerView)
