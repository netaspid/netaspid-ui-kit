import { createPattern } from './patterns/Pattern'
import { ReturnsTransferView } from './patterns/views/ReturnsTransfer'

export type { ReturnsTransferProps } from './patterns/views/ReturnsTransfer'

/** Ownership transfer / Reverse logistics. */
export const ReturnsTransfer = createPattern(ReturnsTransferView)
