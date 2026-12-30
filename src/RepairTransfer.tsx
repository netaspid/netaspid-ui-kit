import { createPattern } from './patterns/Pattern'
import { RepairTransferView } from './patterns/views/RepairTransfer'

export type { RepairTransferProps } from './patterns/views/RepairTransfer'

/** Ownership transfer / Repair of machinery. */
export const RepairTransfer = createPattern(RepairTransferView)
