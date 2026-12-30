import { createPattern } from './patterns/Pattern'
import { TowerThresholdView } from './patterns/views/TowerThreshold'

export type { TowerThresholdProps } from './patterns/views/TowerThreshold'

/** Threshold check / Telecom. */
export const TowerThreshold = createPattern(TowerThresholdView)
