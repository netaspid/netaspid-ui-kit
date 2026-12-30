import { createPattern } from './patterns/Pattern'
import { TableTransferView } from './patterns/views/TableTransfer'

export type { TableTransferProps } from './patterns/views/TableTransfer'

/** Ownership transfer / Restaurant. */
export const TableTransfer = createPattern(TableTransferView)
