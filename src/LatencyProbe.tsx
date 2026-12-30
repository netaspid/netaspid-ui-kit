import { createPattern } from './patterns/Pattern'
import { LatencyProbeView } from './patterns/views/LatencyProbe'

export type { LatencyProbeProps } from './patterns/views/LatencyProbe'

/** Delayed sample. */
export const LatencyProbe = createPattern(LatencyProbeView)
