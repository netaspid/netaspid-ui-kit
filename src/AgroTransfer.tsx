import { createPattern } from './patterns/Pattern'
import { AgroTransferView } from './patterns/views/AgroTransfer'

export type { AgroTransferProps } from './patterns/views/AgroTransfer'

/** Ownership transfer / Greenhouses. */
export const AgroTransfer = createPattern(AgroTransferView)
