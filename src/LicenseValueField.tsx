import { createPattern } from './patterns/Pattern'
import { LicenseValueFieldView } from './patterns/views/LicenseValueField'

export type { LicenseValueFieldProps } from './patterns/views/LicenseValueField'

/** Baseline deviation / Subscriptions and licences. */
export const LicenseValueField = createPattern(LicenseValueFieldView)
