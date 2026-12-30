import { createPattern } from './patterns/Pattern'
import { PrintTransferView } from './patterns/views/PrintTransfer'

export type { PrintTransferProps } from './patterns/views/PrintTransfer'

/** Ownership transfer / Printing. */
export const PrintTransfer = createPattern(PrintTransferView)
