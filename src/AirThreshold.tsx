import { createPattern } from './patterns/Pattern'
import { AirThresholdView } from './patterns/views/AirThreshold'

export type { AirThresholdProps } from './patterns/views/AirThreshold'

/** Threshold check / Air quality. */
export const AirThreshold = createPattern(AirThresholdView)
