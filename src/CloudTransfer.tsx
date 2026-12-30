import { createPattern } from './patterns/Pattern'
import { CloudTransferView } from './patterns/views/CloudTransfer'

export type { CloudTransferProps } from './patterns/views/CloudTransfer'

/** Ownership transfer / Cloud resources. */
export const CloudTransfer = createPattern(CloudTransferView)
