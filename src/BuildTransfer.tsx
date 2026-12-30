import { createPattern } from './patterns/Pattern'
import { BuildTransferView } from './patterns/views/BuildTransfer'

export type { BuildTransferProps } from './patterns/views/BuildTransfer'

/** Ownership transfer / Assembling systems. */
export const BuildTransfer = createPattern(BuildTransferView)
