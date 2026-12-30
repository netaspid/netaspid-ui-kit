import { createPattern } from './patterns/Pattern'
import { RentalCapacitySegmentsView } from './patterns/views/RentalCapacitySegments'

export type { RentalCapacitySegmentsProps } from './patterns/views/RentalCapacitySegments'

/** Structure / Rental of equipment. */
export const RentalCapacitySegments = createPattern(RentalCapacitySegmentsView)
