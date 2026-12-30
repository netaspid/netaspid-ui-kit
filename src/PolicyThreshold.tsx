import { createPattern } from './patterns/Pattern'
import { PolicyThresholdView } from './patterns/views/PolicyThreshold'

export type { PolicyThresholdProps } from './patterns/views/PolicyThreshold'

/** Threshold check / Insurance. */
export const PolicyThreshold = createPattern(PolicyThresholdView)
