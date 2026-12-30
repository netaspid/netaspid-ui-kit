import { createPattern } from './patterns/Pattern'
import { LicenseRuleView } from './patterns/views/LicenseRule'

export type { LicenseRuleProps } from './patterns/views/LicenseRule'

/** Selection rule / Subscriptions and licences. */
export const LicenseRule = createPattern(LicenseRuleView)
