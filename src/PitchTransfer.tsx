import { createPattern } from './patterns/Pattern'
import { PitchTransferView } from './patterns/views/PitchTransfer'

export type { PitchTransferProps } from './patterns/views/PitchTransfer'

/** Ownership transfer / Advertising agency. */
export const PitchTransfer = createPattern(PitchTransferView)
