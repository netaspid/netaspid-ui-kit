import { createPattern } from './patterns/Pattern'
import { AuthorTransferView } from './patterns/views/AuthorTransfer'

export type { AuthorTransferProps } from './patterns/views/AuthorTransfer'

/** Ownership transfer / Publisher. */
export const AuthorTransfer = createPattern(AuthorTransferView)
