import { createPattern } from './patterns/Pattern'
import { TowerThresholdsView } from './patterns/views/TowerThresholds'

export type { TowerThresholdsProps } from './patterns/views/TowerThresholds'

/** Signal threshold / Telecom. */
export const TowerThresholds = createPattern(TowerThresholdsView)
