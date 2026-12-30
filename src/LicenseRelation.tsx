import { createPattern } from './patterns/Pattern'
import { LicenseRelationView } from './patterns/views/LicenseRelation'

export type { LicenseRelationProps } from './patterns/views/LicenseRelation'

/** Related item / Subscriptions and licences. */
export const LicenseRelation = createPattern(LicenseRelationView)
