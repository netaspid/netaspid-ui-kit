import { createPattern } from './patterns/Pattern'
import { GarageThresholdView } from './patterns/views/GarageThreshold'

export type { GarageThresholdProps } from './patterns/views/GarageThreshold'

/** Threshold check / Autoservice. */
export const GarageThreshold = createPattern(GarageThresholdView)
