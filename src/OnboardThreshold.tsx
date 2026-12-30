import { createPattern } from './patterns/Pattern'
import { OnboardThresholdView } from './patterns/views/OnboardThreshold'

export type { OnboardThresholdProps } from './patterns/views/OnboardThreshold'

/** Threshold check / Staff adaptation. */
export const OnboardThreshold = createPattern(OnboardThresholdView)
