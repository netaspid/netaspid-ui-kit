import { createPattern } from './patterns/Pattern'
import { LicenseChangesView } from './patterns/views/LicenseChanges'

export type { LicenseChangesProps } from './patterns/views/LicenseChanges'

/** Change preview / Subscriptions and licences. */
export const LicenseChanges = createPattern(LicenseChangesView)
