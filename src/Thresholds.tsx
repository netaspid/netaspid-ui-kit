import { createPattern } from './patterns/Pattern'
import { ThresholdsView } from './patterns/views/Thresholds'

export type { ThresholdsProps } from './patterns/views/Thresholds'

/** Threshold lines. */
export const Thresholds = createPattern(ThresholdsView)
