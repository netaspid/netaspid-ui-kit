import { createPattern } from './patterns/Pattern'
import { DevThresholdView } from './patterns/views/DevThreshold'

export type { DevThresholdProps } from './patterns/views/DevThreshold'

/** Threshold check / Development of software. */
export const DevThreshold = createPattern(DevThresholdView)
