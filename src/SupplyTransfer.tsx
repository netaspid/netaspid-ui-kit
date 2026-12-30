import { createPattern } from './patterns/Pattern'
import { SupplyTransferView } from './patterns/views/SupplyTransfer'

export type { SupplyTransferProps } from './patterns/views/SupplyTransfer'

/** Ownership transfer / Procurement. */
export const SupplyTransfer = createPattern(SupplyTransferView)
