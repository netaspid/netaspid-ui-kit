import { createPattern } from './patterns/Pattern'
import { TowerLatencyProbeView } from './patterns/views/TowerLatencyProbe'

export type { TowerLatencyProbeProps } from './patterns/views/TowerLatencyProbe'

/** Measurement / Telecom. */
export const TowerLatencyProbe = createPattern(TowerLatencyProbeView)
