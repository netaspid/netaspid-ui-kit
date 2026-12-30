import { createPattern } from './patterns/Pattern'
import { AirThresholdsView } from './patterns/views/AirThresholds'

export type { AirThresholdsProps } from './patterns/views/AirThresholds'

/** Signal threshold / Air quality. */
export const AirThresholds = createPattern(AirThresholdsView)
