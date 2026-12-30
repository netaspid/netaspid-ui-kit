import { createPattern } from './patterns/Pattern'
import { AttachmentStripView } from './patterns/views/AttachmentStrip'

export type { AttachmentStripProps } from './patterns/views/AttachmentStrip'

/** Investments. */
export const AttachmentStrip = createPattern(AttachmentStripView)
