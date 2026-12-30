import { createPattern } from './patterns/Pattern'
import { GrantTransferView } from './patterns/views/GrantTransfer'

export type { GrantTransferProps } from './patterns/views/GrantTransfer'

/** Ownership transfer / Grants. */
export const GrantTransfer = createPattern(GrantTransferView)
