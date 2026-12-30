import { createPattern } from './patterns/Pattern'
import { StreamLatencyProbeView } from './patterns/views/StreamLatencyProbe'

export type { StreamLatencyProbeProps } from './patterns/views/StreamLatencyProbe'

/** Measurement / Streaming. */
export const StreamLatencyProbe = createPattern(StreamLatencyProbeView)
