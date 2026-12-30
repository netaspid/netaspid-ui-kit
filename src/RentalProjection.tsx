import { createPattern } from './patterns/Pattern'
import { RentalProjectionView } from './patterns/views/RentalProjection'

export type { RentalProjectionProps } from './patterns/views/RentalProjection'

/** Period forecast / Rental of equipment. */
export const RentalProjection = createPattern(RentalProjectionView)
