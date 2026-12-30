import { createPattern } from './patterns/Pattern'
import { StudioThresholdView } from './patterns/views/StudioThreshold'

export type { StudioThresholdProps } from './patterns/views/StudioThreshold'

/** Threshold check / Photo studios. */
export const StudioThreshold = createPattern(StudioThresholdView)
