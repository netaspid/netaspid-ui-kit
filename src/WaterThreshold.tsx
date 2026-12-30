import { createPattern } from './patterns/Pattern'
import { WaterThresholdView } from './patterns/views/WaterThreshold'

export type { WaterThresholdProps } from './patterns/views/WaterThreshold'

/** Threshold check / Water supply. */
export const WaterThreshold = createPattern(WaterThresholdView)
