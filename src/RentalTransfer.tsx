import { createPattern } from './patterns/Pattern'
import { RentalTransferView } from './patterns/views/RentalTransfer'

export type { RentalTransferProps } from './patterns/views/RentalTransfer'

/** Ownership transfer / Rental of equipment. */
export const RentalTransfer = createPattern(RentalTransferView)
