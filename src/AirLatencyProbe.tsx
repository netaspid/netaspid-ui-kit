import { createPattern } from './patterns/Pattern'
import { AirLatencyProbeView } from './patterns/views/AirLatencyProbe'

export type { AirLatencyProbeProps } from './patterns/views/AirLatencyProbe'

/** Measurement / Air quality. */
export const AirLatencyProbe = createPattern(AirLatencyProbeView)
