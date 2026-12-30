import { createPattern } from './patterns/Pattern'
import { SprintTransferView } from './patterns/views/SprintTransfer'

export type { SprintTransferProps } from './patterns/views/SprintTransfer'

/** Ownership transfer / Team resources. */
export const SprintTransfer = createPattern(SprintTransferView)
