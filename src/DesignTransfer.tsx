import { createPattern } from './patterns/Pattern'
import { DesignTransferView } from './patterns/views/DesignTransfer'

export type { DesignTransferProps } from './patterns/views/DesignTransfer'

/** Ownership transfer / Designing. */
export const DesignTransfer = createPattern(DesignTransferView)
