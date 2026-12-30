import { createPattern } from './patterns/Pattern'
import { BuildThresholdsView } from './patterns/views/BuildThresholds'

export type { BuildThresholdsProps } from './patterns/views/BuildThresholds'

/** Signal threshold / Assembling systems. */
export const BuildThresholds = createPattern(BuildThresholdsView)
