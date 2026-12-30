import { createPattern } from './patterns/Pattern'
import { SolarThresholdsView } from './patterns/views/SolarThresholds'

export type { SolarThresholdsProps } from './patterns/views/SolarThresholds'

/** Signal threshold / Solar power. */
export const SolarThresholds = createPattern(SolarThresholdsView)
