import { createPattern } from './patterns/Pattern'
import { EstateTransferView } from './patterns/views/EstateTransfer'

export type { EstateTransferProps } from './patterns/views/EstateTransfer'

/** Ownership transfer / Real estate. */
export const EstateTransfer = createPattern(EstateTransferView)
