import { createPattern } from './patterns/Pattern'
import { RentalThresholdView } from './patterns/views/RentalThreshold'

export type { RentalThresholdProps } from './patterns/views/RentalThreshold'

/** Threshold check / Rental of equipment. */
export const RentalThreshold = createPattern(RentalThresholdView)
