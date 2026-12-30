import { createPattern } from './patterns/Pattern'
import { WaterThresholdsView } from './patterns/views/WaterThresholds'

export type { WaterThresholdsProps } from './patterns/views/WaterThresholds'

/** Signal threshold / Water supply. */
export const WaterThresholds = createPattern(WaterThresholdsView)
