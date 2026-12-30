import { createPattern } from './patterns/Pattern'
import { LicensePairView } from './patterns/views/LicensePair'

export type { LicensePairProps } from './patterns/views/LicensePair'

/** Record comparison / Subscriptions and licences. */
export const LicensePair = createPattern(LicensePairView)
