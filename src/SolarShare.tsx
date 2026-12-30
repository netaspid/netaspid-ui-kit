import { createPattern } from './patterns/Pattern'
import { SolarShareView } from './patterns/views/SolarShare'

export type { SolarShareProps } from './patterns/views/SolarShare'

/** Metric breakdown / Solar power. */
export const SolarShare = createPattern(SolarShareView)
