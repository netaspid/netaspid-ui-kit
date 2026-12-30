import { createPattern } from './patterns/Pattern'
import { SupportThresholdView } from './patterns/views/SupportThreshold'

export type { SupportThresholdProps } from './patterns/views/SupportThreshold'

/** Threshold check / Support. */
export const SupportThreshold = createPattern(SupportThresholdView)
