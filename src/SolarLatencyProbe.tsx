import { createPattern } from './patterns/Pattern'
import { SolarLatencyProbeView } from './patterns/views/SolarLatencyProbe'

export type { SolarLatencyProbeProps } from './patterns/views/SolarLatencyProbe'

/** Measurement / Solar power. */
export const SolarLatencyProbe = createPattern(SolarLatencyProbeView)
