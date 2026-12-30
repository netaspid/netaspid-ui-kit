import { createPattern } from './patterns/Pattern'
import { RentalPairView } from './patterns/views/RentalPair'

export type { RentalPairProps } from './patterns/views/RentalPair'

/** Record comparison / Rental of equipment. */
export const RentalPair = createPattern(RentalPairView)
