import { createPattern } from './patterns/Pattern'
import { RailTransferView } from './patterns/views/RailTransfer'

export type { RailTransferProps } from './patterns/views/RailTransfer'

/** Ownership transfer / The railway. */
export const RailTransfer = createPattern(RailTransferView)
