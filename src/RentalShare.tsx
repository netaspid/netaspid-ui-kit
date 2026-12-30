import { createPattern } from './patterns/Pattern'
import { RentalShareView } from './patterns/views/RentalShare'

export type { RentalShareProps } from './patterns/views/RentalShare'

/** Metric breakdown / Rental of equipment. */
export const RentalShare = createPattern(RentalShareView)
