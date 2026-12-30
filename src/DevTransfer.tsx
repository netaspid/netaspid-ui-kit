import { createPattern } from './patterns/Pattern'
import { DevTransferView } from './patterns/views/DevTransfer'

export type { DevTransferProps } from './patterns/views/DevTransfer'

/** Ownership transfer / Development of software. */
export const DevTransfer = createPattern(DevTransferView)
