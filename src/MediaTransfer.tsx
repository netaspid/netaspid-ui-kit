import { createPattern } from './patterns/Pattern'
import { MediaTransferView } from './patterns/views/MediaTransfer'

export type { MediaTransferProps } from './patterns/views/MediaTransfer'

/** Ownership transfer / Media planning. */
export const MediaTransfer = createPattern(MediaTransferView)
