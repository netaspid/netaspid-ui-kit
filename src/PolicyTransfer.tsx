import { createPattern } from './patterns/Pattern'
import { PolicyTransferView } from './patterns/views/PolicyTransfer'

export type { PolicyTransferProps } from './patterns/views/PolicyTransfer'

/** Ownership transfer / Insurance. */
export const PolicyTransfer = createPattern(PolicyTransferView)
