import { createPattern } from './patterns/Pattern'
import { WorkshopTransferView } from './patterns/views/WorkshopTransfer'

export type { WorkshopTransferProps } from './patterns/views/WorkshopTransfer'

/** Ownership transfer / Production. */
export const WorkshopTransfer = createPattern(WorkshopTransferView)
