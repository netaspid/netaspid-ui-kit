import { createPattern } from './patterns/Pattern'
import { WaterTransferView } from './patterns/views/WaterTransfer'

export type { WaterTransferProps } from './patterns/views/WaterTransfer'

/** Ownership transfer / Water supply. */
export const WaterTransfer = createPattern(WaterTransferView)
