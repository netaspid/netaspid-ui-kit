import { createPattern } from './patterns/Pattern'
import { AirTransferView } from './patterns/views/AirTransfer'

export type { AirTransferProps } from './patterns/views/AirTransfer'

/** Ownership transfer / Air quality. */
export const AirTransfer = createPattern(AirTransferView)
