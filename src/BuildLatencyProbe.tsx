import { createPattern } from './patterns/Pattern'
import { BuildLatencyProbeView } from './patterns/views/BuildLatencyProbe'

export type { BuildLatencyProbeProps } from './patterns/views/BuildLatencyProbe'

/** Measurement / Assembling systems. */
export const BuildLatencyProbe = createPattern(BuildLatencyProbeView)
