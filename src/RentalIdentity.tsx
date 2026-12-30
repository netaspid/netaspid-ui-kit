import { createPattern } from './patterns/Pattern'
import { RentalIdentityView } from './patterns/views/RentalIdentity'

export type { RentalIdentityProps } from './patterns/views/RentalIdentity'

/** Item details / Rental of equipment. */
export const RentalIdentity = createPattern(RentalIdentityView)
