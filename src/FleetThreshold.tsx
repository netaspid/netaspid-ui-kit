import { createPattern } from './patterns/Pattern'
import { FleetThresholdView } from './patterns/views/FleetThreshold'

export type { FleetThresholdProps } from './patterns/views/FleetThreshold'

/** Threshold check / Fleet management. */
export const FleetThreshold = createPattern(FleetThresholdView)
