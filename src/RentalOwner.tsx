import { createPattern } from './patterns/Pattern'
import { RentalOwnerView } from './patterns/views/RentalOwner'

export type { RentalOwnerProps } from './patterns/views/RentalOwner'

/** Assignee selection / Rental of equipment. */
export const RentalOwner = createPattern(RentalOwnerView)
