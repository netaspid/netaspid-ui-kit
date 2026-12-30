import { createPattern } from './patterns/Pattern'
import { LicenseChecklistView } from './patterns/views/LicenseChecklist'

export type { LicenseChecklistProps } from './patterns/views/LicenseChecklist'

/** Completeness check / Subscriptions and licences. */
export const LicenseChecklist = createPattern(LicenseChecklistView)
