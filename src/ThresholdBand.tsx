import { createPattern } from './patterns/Pattern'
import { ThresholdBandView } from './patterns/views/ThresholdBand'

export type { ThresholdBandProps } from './patterns/views/ThresholdBand'

/** Threshold. */
export const ThresholdBand = createPattern(ThresholdBandView)
