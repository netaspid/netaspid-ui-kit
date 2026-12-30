import { createPattern } from './patterns/Pattern'
import { LicenseSignalView } from './patterns/views/LicenseSignal'

export type { LicenseSignalProps } from './patterns/views/LicenseSignal'

/** Analytics dashboard / Subscriptions and licences. */
export const LicenseSignal = createPattern(LicenseSignalView)
