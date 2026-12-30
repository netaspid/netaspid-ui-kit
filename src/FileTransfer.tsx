import { createPattern } from './patterns/Pattern'
import { FileTransferView } from './patterns/views/FileTransfer'

export type { FileTransferProps } from './patterns/views/FileTransfer'

/** File transfer. */
export const FileTransfer = createPattern(FileTransferView)
