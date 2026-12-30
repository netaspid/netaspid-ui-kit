import { createPattern } from './patterns/Pattern'
import { StreamTransferView } from './patterns/views/StreamTransfer'

export type { StreamTransferProps } from './patterns/views/StreamTransfer'

/** Ownership transfer / Streaming. */
export const StreamTransfer = createPattern(StreamTransferView)
