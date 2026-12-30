import { createPattern } from './patterns/Pattern'
import { RailThresholdView } from './patterns/views/RailThreshold'

export type { RailThresholdProps } from './patterns/views/RailThreshold'

/** Threshold check / The railway. */
export const RailThreshold = createPattern(RailThresholdView)
