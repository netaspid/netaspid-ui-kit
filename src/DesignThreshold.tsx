import { createPattern } from './patterns/Pattern'
import { DesignThresholdView } from './patterns/views/DesignThreshold'

export type { DesignThresholdProps } from './patterns/views/DesignThreshold'

/** Threshold check / Designing. */
export const DesignThreshold = createPattern(DesignThresholdView)
