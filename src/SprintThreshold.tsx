import { createPattern } from './patterns/Pattern'
import { SprintThresholdView } from './patterns/views/SprintThreshold'

export type { SprintThresholdProps } from './patterns/views/SprintThreshold'

/** Threshold check / Team resources. */
export const SprintThreshold = createPattern(SprintThresholdView)
