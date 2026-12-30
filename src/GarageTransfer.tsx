import { createPattern } from './patterns/Pattern'
import { GarageTransferView } from './patterns/views/GarageTransfer'

export type { GarageTransferProps } from './patterns/views/GarageTransfer'

/** Ownership transfer / Autoservice. */
export const GarageTransfer = createPattern(GarageTransferView)
