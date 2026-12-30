import { createPattern } from './patterns/Pattern'
import { LicenseProjectionView } from './patterns/views/LicenseProjection'

export type { LicenseProjectionProps } from './patterns/views/LicenseProjection'

/** Period forecast / Subscriptions and licences. */
export const LicenseProjection = createPattern(LicenseProjectionView)
