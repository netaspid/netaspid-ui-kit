import { createPattern } from './patterns/Pattern'
import { AgroLatencyProbeView } from './patterns/views/AgroLatencyProbe'

export type { AgroLatencyProbeProps } from './patterns/views/AgroLatencyProbe'

/** Measurement / Greenhouses. */
export const AgroLatencyProbe = createPattern(AgroLatencyProbeView)
