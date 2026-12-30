import { createPattern } from './patterns/Pattern'
import { HotelTransferView } from './patterns/views/HotelTransfer'

export type { HotelTransferProps } from './patterns/views/HotelTransfer'

/** Ownership transfer / Hotels. */
export const HotelTransfer = createPattern(HotelTransferView)
