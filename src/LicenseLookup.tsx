import { createPattern } from './patterns/Pattern'
import { LicenseLookupView } from './patterns/views/LicenseLookup'

export type { LicenseLookupProps } from './patterns/views/LicenseLookup'

/** Item lookup / Subscriptions and licences. */
export const LicenseLookup = createPattern(LicenseLookupView)
