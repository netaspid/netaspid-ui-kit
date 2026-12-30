import { createPattern } from './patterns/Pattern'
import { RentalChangesView } from './patterns/views/RentalChanges'

export type { RentalChangesProps } from './patterns/views/RentalChanges'

/** Change preview / Rental of equipment. */
export const RentalChanges = createPattern(RentalChangesView)
