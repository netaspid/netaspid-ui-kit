import { createPattern } from './patterns/Pattern'
import { RentalSelectionTotalView } from './patterns/views/RentalSelectionTotal'

export type { RentalSelectionTotalProps } from './patterns/views/RentalSelectionTotal'

/** Selection total / Rental of equipment. */
export const RentalSelectionTotal = createPattern(RentalSelectionTotalView)
