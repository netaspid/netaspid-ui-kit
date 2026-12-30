import { createPattern } from './patterns/Pattern'
import { PitchThresholdView } from './patterns/views/PitchThreshold'

export type { PitchThresholdProps } from './patterns/views/PitchThreshold'

/** Threshold check / Advertising agency. */
export const PitchThreshold = createPattern(PitchThresholdView)
