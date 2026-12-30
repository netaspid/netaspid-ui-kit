import { createPattern } from './patterns/Pattern'
import { StreamThresholdsView } from './patterns/views/StreamThresholds'

export type { StreamThresholdsProps } from './patterns/views/StreamThresholds'

/** Signal threshold / Streaming. */
export const StreamThresholds = createPattern(StreamThresholdsView)
