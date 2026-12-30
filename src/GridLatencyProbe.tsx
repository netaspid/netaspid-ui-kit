import { createPattern } from './patterns/Pattern'
import { GridLatencyProbeView } from './patterns/views/GridLatencyProbe'

export type { GridLatencyProbeProps } from './patterns/views/GridLatencyProbe'

/** Measurement / The power grid. */
export const GridLatencyProbe = createPattern(GridLatencyProbeView)
