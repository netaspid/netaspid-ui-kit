import { createPattern } from './patterns/Pattern'
import { DatasetTransferView } from './patterns/views/DatasetTransfer'

export type { DatasetTransferProps } from './patterns/views/DatasetTransfer'

/** Ownership transfer / Data markup. */
export const DatasetTransfer = createPattern(DatasetTransferView)
