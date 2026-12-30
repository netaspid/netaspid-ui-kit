import { createPattern } from './patterns/Pattern'
import { LibraryTransferView } from './patterns/views/LibraryTransfer'

export type { LibraryTransferProps } from './patterns/views/LibraryTransfer'

/** Ownership transfer / Library. */
export const LibraryTransfer = createPattern(LibraryTransferView)
