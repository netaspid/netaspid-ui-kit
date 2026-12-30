import { createPattern } from './patterns/Pattern'
import { RentalLookupView } from './patterns/views/RentalLookup'

export type { RentalLookupProps } from './patterns/views/RentalLookup'

/** Item lookup / Rental of equipment. */
export const RentalLookup = createPattern(RentalLookupView)
