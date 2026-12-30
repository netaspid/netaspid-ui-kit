import { createPattern } from './patterns/Pattern'
import { FulfillTransferView } from './patterns/views/FulfillTransfer'

export type { FulfillTransferProps } from './patterns/views/FulfillTransfer'

/** Ownership transfer / Warehouse and equipment. */
export const FulfillTransfer = createPattern(FulfillTransferView)
