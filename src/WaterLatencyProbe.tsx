import { createPattern } from './patterns/Pattern'
import { WaterLatencyProbeView } from './patterns/views/WaterLatencyProbe'

export type { WaterLatencyProbeProps } from './patterns/views/WaterLatencyProbe'

/** Measurement / Water supply. */
export const WaterLatencyProbe = createPattern(WaterLatencyProbeView)
