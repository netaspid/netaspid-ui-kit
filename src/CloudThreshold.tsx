import { createPattern } from './patterns/Pattern'
import { CloudThresholdView } from './patterns/views/CloudThreshold'

export type { CloudThresholdProps } from './patterns/views/CloudThreshold'

/** Threshold check / Cloud resources. */
export const CloudThreshold = createPattern(CloudThresholdView)
