import { createPattern } from './patterns/Pattern'
import { PortTransferView } from './patterns/views/PortTransfer'

export type { PortTransferProps } from './patterns/views/PortTransfer'

/** Ownership transfer / Maritime logistics. */
export const PortTransfer = createPattern(PortTransferView)
