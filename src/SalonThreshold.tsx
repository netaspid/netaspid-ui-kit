import { createPattern } from './patterns/Pattern'
import { SalonThresholdView } from './patterns/views/SalonThreshold'

export type { SalonThresholdProps } from './patterns/views/SalonThreshold'

/** Threshold check / Salons and services. */
export const SalonThreshold = createPattern(SalonThresholdView)
