import { createPattern } from './patterns/Pattern'
import { FleetTransferView } from './patterns/views/FleetTransfer'

export type { FleetTransferProps } from './patterns/views/FleetTransfer'

/** Ownership transfer / Fleet management. */
export const FleetTransfer = createPattern(FleetTransferView)
