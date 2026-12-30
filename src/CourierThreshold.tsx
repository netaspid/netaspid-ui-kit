import { createPattern } from './patterns/Pattern'
import { CourierThresholdView } from './patterns/views/CourierThreshold'

export type { CourierThresholdProps } from './patterns/views/CourierThreshold'

/** Threshold check / Courier delivery. */
export const CourierThreshold = createPattern(CourierThresholdView)
