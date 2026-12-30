import { createPattern } from './patterns/Pattern'
import { LicenseStageMapView } from './patterns/views/LicenseStageMap'

export type { LicenseStageMapProps } from './patterns/views/LicenseStageMap'

/** Transition matrix / Subscriptions and licences. */
export const LicenseStageMap = createPattern(LicenseStageMapView)
