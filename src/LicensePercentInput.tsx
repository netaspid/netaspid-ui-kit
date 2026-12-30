import { createPattern } from './patterns/Pattern'
import { LicensePercentInputView } from './patterns/views/LicensePercentInput'

export type { LicensePercentInputProps } from './patterns/views/LicensePercentInput'

/** Share / Subscriptions and licences. */
export const LicensePercentInput = createPattern(LicensePercentInputView)
