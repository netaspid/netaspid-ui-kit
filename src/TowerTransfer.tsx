import { createPattern } from './patterns/Pattern'
import { TowerTransferView } from './patterns/views/TowerTransfer'

export type { TowerTransferProps } from './patterns/views/TowerTransfer'

/** Ownership transfer / Telecom. */
export const TowerTransfer = createPattern(TowerTransferView)
