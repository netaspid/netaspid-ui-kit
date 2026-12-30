import { createPattern } from './patterns/Pattern'
import { ContentTransferView } from './patterns/views/ContentTransfer'

export type { ContentTransferProps } from './patterns/views/ContentTransfer'

/** Ownership transfer / Editorial. */
export const ContentTransfer = createPattern(ContentTransferView)
