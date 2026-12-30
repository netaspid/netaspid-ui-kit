import { createPattern } from './patterns/Pattern'
import { SupportTransferView } from './patterns/views/SupportTransfer'

export type { SupportTransferProps } from './patterns/views/SupportTransfer'

/** Ownership transfer / Support. */
export const SupportTransfer = createPattern(SupportTransferView)
