import { createPattern } from './patterns/Pattern'
import { FieldTransferView } from './patterns/views/FieldTransfer'

export type { FieldTransferProps } from './patterns/views/FieldTransfer'

/** Ownership transfer / On-site service. */
export const FieldTransfer = createPattern(FieldTransferView)
