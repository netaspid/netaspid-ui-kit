import { createPattern } from './patterns/Pattern'
import { StreamThresholdView } from './patterns/views/StreamThreshold'

export type { StreamThresholdProps } from './patterns/views/StreamThreshold'

/** Threshold check / Streaming. */
export const StreamThreshold = createPattern(StreamThresholdView)
