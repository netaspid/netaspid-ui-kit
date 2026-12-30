import { createPattern } from './patterns/Pattern'
import { GridTransferView } from './patterns/views/GridTransfer'

export type { GridTransferProps } from './patterns/views/GridTransfer'

/** Ownership transfer / The power grid. */
export const GridTransfer = createPattern(GridTransferView)
