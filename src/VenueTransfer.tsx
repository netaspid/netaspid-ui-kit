import { createPattern } from './patterns/Pattern'
import { VenueTransferView } from './patterns/views/VenueTransfer'

export type { VenueTransferProps } from './patterns/views/VenueTransfer'

/** Ownership transfer / Tickets and events. */
export const VenueTransfer = createPattern(VenueTransferView)
