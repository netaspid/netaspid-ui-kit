import { createPattern } from './patterns/Pattern'
import { SolarThresholdView } from './patterns/views/SolarThreshold'

export type { SolarThresholdProps } from './patterns/views/SolarThreshold'

/** Threshold check / Solar power. */
export const SolarThreshold = createPattern(SolarThresholdView)
