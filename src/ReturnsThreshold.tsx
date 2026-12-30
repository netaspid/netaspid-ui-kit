import { createPattern } from './patterns/Pattern'
import { ReturnsThresholdView } from './patterns/views/ReturnsThreshold'

export type { ReturnsThresholdProps } from './patterns/views/ReturnsThreshold'

/** Threshold check / Reverse logistics. */
export const ReturnsThreshold = createPattern(ReturnsThresholdView)
