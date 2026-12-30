import { createPattern } from './patterns/Pattern'
import { MoveTransferView } from './patterns/views/MoveTransfer'

export type { MoveTransferProps } from './patterns/views/MoveTransfer'

/** Ownership transfer / Relocations. */
export const MoveTransfer = createPattern(MoveTransferView)
