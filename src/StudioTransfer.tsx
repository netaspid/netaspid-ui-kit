import { createPattern } from './patterns/Pattern'
import { StudioTransferView } from './patterns/views/StudioTransfer'

export type { StudioTransferProps } from './patterns/views/StudioTransfer'

/** Ownership transfer / Photo studios. */
export const StudioTransfer = createPattern(StudioTransferView)
