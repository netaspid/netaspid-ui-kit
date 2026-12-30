import { createPattern } from './patterns/Pattern'
import { ParkingTransferView } from './patterns/views/ParkingTransfer'

export type { ParkingTransferProps } from './patterns/views/ParkingTransfer'

/** Ownership transfer / Parking. */
export const ParkingTransfer = createPattern(ParkingTransferView)
