import { createPattern } from './patterns/Pattern'
import { AgroThresholdsView } from './patterns/views/AgroThresholds'

export type { AgroThresholdsProps } from './patterns/views/AgroThresholds'

/** Signal threshold / Greenhouses. */
export const AgroThresholds = createPattern(AgroThresholdsView)
