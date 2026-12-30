import { createPattern } from './patterns/Pattern'
import { LicenseFanSpeedView } from './patterns/views/LicenseFanSpeed'

export type { LicenseFanSpeedProps } from './patterns/views/LicenseFanSpeed'

/** Regulator / Subscriptions and licences. */
export const LicenseFanSpeed = createPattern(LicenseFanSpeedView)
